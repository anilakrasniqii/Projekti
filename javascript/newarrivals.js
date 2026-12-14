const grupetArritjeve = document.querySelectorAll(".arrival-group");
const butonatBlerjes = document.querySelectorAll(".arrival-buy-link");
const dritarjaBlerjes = document.querySelector(".checkout-overlay");
const pamjaProduktit = document.querySelector(".checkout-product-view");
const pamjaLogin = document.querySelector(".checkout-login-view");
const mbyllDritaren = document.querySelector(".checkout-close");
const shtoNeQese = document.querySelector(".checkout-add-to-bag");
const pagesaMeKarte = document.querySelector(".checkout-card-payment");
const fotoProduktit = document.querySelector(".checkout-product-image");
const kategoria = document.querySelector(".checkout-product-category");
const emriProduktit = document.querySelector(".checkout-product-title");
const pershkrimiProduktit = document.querySelector(".checkout-product-description");
const cmimiProduktit = document.querySelector(".checkout-product-price");
const totali = document.querySelector(".checkout-total");
const zgjedhjaMadhesise = document.querySelector(".checkout-size-selection");
const butonatMadhesise = document.querySelectorAll(".checkout-size-button");
const sasia = document.querySelector(".checkout-quantity");
const ulSasine = document.querySelector(".checkout-quantity-decrease");
const rritSasine = document.querySelector(".checkout-quantity-increase");
let cmimiAktual = 0;
let sasiaAktuale = 1;
let sasiaMaksimale = 2;

function llogaritTotalin() {
  totali.textContent = "Total: €" + (cmimiAktual * sasiaAktuale + 5);
}

grupetArritjeve.forEach(function (grupi) {
  const kartatArritjeve = grupi.querySelector(".arrival-cards");
  const butoniMajtas = grupi.querySelector(".arrival-slider-previous");
  const butoniDjathtas = grupi.querySelector(".arrival-slider-next");

  function shfaqTriKarta() {
    const kartat = kartatArritjeve.querySelectorAll(".arrival-card");

    kartat.forEach(function (karta, indeksi) {
      if (indeksi >= 3) {
        karta.classList.add("arrival-card-hidden");
      } else {
        karta.classList.remove("arrival-card-hidden");
      }
    });
  }

  butoniMajtas.addEventListener("click", function () {
    const kartat = kartatArritjeve.querySelectorAll(".arrival-card");
    const kartaFundit = kartat[kartat.length - 1];

    kartaFundit.remove();
    kartatArritjeve.prepend(kartaFundit);
    shfaqTriKarta();
  });

  butoniDjathtas.addEventListener("click", function () {
    const kartaPare = kartatArritjeve.querySelector(".arrival-card");

    kartaPare.remove();
    kartatArritjeve.append(kartaPare);
    shfaqTriKarta();
  });

  shfaqTriKarta();
});

butonatBlerjes.forEach(function (butoni) {
  butoni.addEventListener("click", function () {
    const kartaProduktit = butoni.closest(".arrival-card");
    const foto = kartaProduktit.querySelector(".arrival-image img");
    const cmimi = kartaProduktit.querySelector(".arrival-price");
    const vleraCmimit = Number(cmimi.getAttribute("data-price"));
    cmimiAktual = vleraCmimit;
    sasiaAktuale = 1;

    fotoProduktit.src = foto.src;
    fotoProduktit.alt = foto.alt;
    const paragrafetProduktit = kartaProduktit.querySelectorAll("p");
    kategoria.textContent = kartaProduktit.querySelector(".arrival-category").textContent;
    if (kategoria.textContent === "Jackets" || kategoria.textContent === "Coats") {
      sasiaMaksimale = 2;
    } else if (kategoria.textContent === "Knitwear" || kategoria.textContent === "Sweatshirts") {
      sasiaMaksimale = 3;
    } else if (kategoria.textContent === "Jeans") {
      sasiaMaksimale = 4;
    } else if (kategoria.textContent === "Tops" || kategoria.textContent === "Skirts") {
      sasiaMaksimale = 1;
    } else {
      sasiaMaksimale = 2;
    }
    emriProduktit.textContent = kartaProduktit.querySelector("h3").textContent;
    pershkrimiProduktit.textContent = paragrafetProduktit[1].textContent;
    cmimiProduktit.textContent = cmimi.textContent;
    sasia.textContent = sasiaAktuale;
    butonatMadhesise.forEach(function (butoniMadhesise) {
      butoniMadhesise.classList.remove("size-selected");
    });
    if (kategoria.textContent === "Bags") {
      zgjedhjaMadhesise.classList.add("checkout-view-hidden");
    } else {
      zgjedhjaMadhesise.classList.remove("checkout-view-hidden");
    }
    llogaritTotalin();
    pamjaProduktit.classList.remove("checkout-view-hidden");
    pamjaLogin.classList.add("checkout-view-hidden");
    dritarjaBlerjes.classList.add("modal-open");
  });
});

butonatMadhesise.forEach(function (butoniMadhesise) {
  butoniMadhesise.addEventListener("click", function () {
    butonatMadhesise.forEach(function (butoni) {
      butoni.classList.remove("size-selected");
    });
    butoniMadhesise.classList.add("size-selected");
  });
});

ulSasine.addEventListener("click", function () {
  if (sasiaAktuale > 1) {
    sasiaAktuale = sasiaAktuale - 1;
    sasia.textContent = sasiaAktuale;
    llogaritTotalin();
  }
});

rritSasine.addEventListener("click", function () {
  if (sasiaAktuale < sasiaMaksimale) {
    sasiaAktuale = sasiaAktuale + 1;
    sasia.textContent = sasiaAktuale;
    llogaritTotalin();
  }
});

function shfaqLogin() {
  pamjaProduktit.classList.add("checkout-view-hidden");
  pamjaLogin.classList.remove("checkout-view-hidden");
}

shtoNeQese.addEventListener("click", shfaqLogin);
pagesaMeKarte.addEventListener("click", shfaqLogin);

mbyllDritaren.addEventListener("click", function () {
  dritarjaBlerjes.classList.remove("modal-open");
});
