const butonatProduktit = document.querySelectorAll(".view-product-button");
const dritarja = document.querySelector(
  ".homepage-checkout-overlay",
);
const pamjaProduktit = document.querySelector(".homepage-product-view");
const pamjaLogin = document.querySelector(".homepage-login-view");
const mbyllDritaren = document.querySelector(
  ".homepage-checkout-close",
);
const fotoProduktit = document.querySelector(".homepage-checkout-image");
const emriProduktit = document.querySelector(".homepage-checkout-title");
const cmimiProduktit = document.querySelector(".homepage-checkout-price");
const totaliProduktit = document.querySelector(".homepage-checkout-total");
const zgjedhjaMadhesise = document.querySelector(
  ".homepage-size-selection",
);
const butonatMadhesise = document.querySelectorAll(".homepage-size-button");
const sasia = document.querySelector(".homepage-quantity");
const ulSasine = document.querySelector(
  ".homepage-quantity-decrease",
);
const rritSasine = document.querySelector(
  ".homepage-quantity-increase",
);
const shtoNeQese = document.querySelector(".homepage-add-to-bag");
const pagesaMeKarte = document.querySelector(".homepage-card-payment");
let cmimiAktual = 0;
let sasiaAktuale = 1;

function updateTotal() {
  totaliProduktit.textContent =
    "Total: €" + (cmimiAktual * sasiaAktuale + 5);
}

butonatProduktit.forEach(function (butoni) {
  butoni.addEventListener("click", function () {
    const kartaProduktit = butoni.closest("article");
    const foto = kartaProduktit.querySelector("img");
    const emri = kartaProduktit.querySelector("h3");
    const elementiCmimit = kartaProduktit.querySelector(".featured-price");
    cmimiAktual = Number(elementiCmimit.getAttribute("data-price"));
    sasiaAktuale = 1;

    fotoProduktit.src = foto.src;
    fotoProduktit.alt = foto.alt;
    emriProduktit.textContent = emri.textContent;
    cmimiProduktit.textContent = "€" + cmimiAktual;
    sasia.textContent = sasiaAktuale;
    butonatMadhesise.forEach(function (butoniMadhesise) {
      butoniMadhesise.classList.remove("size-selected");
    });
    if (emri.textContent.toLowerCase().includes("bag")) {
      zgjedhjaMadhesise.classList.add("homepage-view-hidden");
    } else {
      zgjedhjaMadhesise.classList.remove("homepage-view-hidden");
    }
    updateTotal();
    pamjaProduktit.classList.remove("homepage-view-hidden");
    pamjaLogin.classList.add("homepage-view-hidden");
    dritarja.classList.add("modal-open");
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
    updateTotal();
  }
});

rritSasine.addEventListener("click", function () {
  if (sasiaAktuale < 2) {
    sasiaAktuale = sasiaAktuale + 1;
    sasia.textContent = sasiaAktuale;
    updateTotal();
  }
});

function showLogin() {
  pamjaProduktit.classList.add("homepage-view-hidden");
  pamjaLogin.classList.remove("homepage-view-hidden");
}

shtoNeQese.addEventListener("click", showLogin);
pagesaMeKarte.addEventListener("click", showLogin);

mbyllDritaren.addEventListener("click", function () {
  dritarja.classList.remove("modal-open");
});
