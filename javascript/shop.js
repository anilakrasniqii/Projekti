const shopGroups = document.querySelectorAll(".shop-group");
const shopBuyButtons = document.querySelectorAll(".shop-buy-link");
const checkoutOverlay = document.querySelector(".checkout-overlay");
const productView = document.querySelector(".checkout-product-view");
const loginView = document.querySelector(".checkout-login-view");
const checkoutCloseButton = document.querySelector(".checkout-close");
const addToBagButton = document.querySelector(".checkout-add-to-bag");
const cardPaymentButton = document.querySelector(".checkout-card-payment");
const checkoutImage = document.querySelector(".checkout-product-image");
const checkoutCategory = document.querySelector(".checkout-product-category");
const checkoutTitle = document.querySelector(".checkout-product-title");
const checkoutDescription = document.querySelector(
  ".checkout-product-description",
);
const checkoutPrice = document.querySelector(".checkout-product-price");
const checkoutTotal = document.querySelector(".checkout-total");
const sizeSelection = document.querySelector(".checkout-size-selection");
const sizeButtons = document.querySelectorAll(".checkout-size-button");
const quantity = document.querySelector(".checkout-quantity");
const decreaseQuantity = document.querySelector(".checkout-quantity-decrease");
const increaseQuantity = document.querySelector(".checkout-quantity-increase");
let currentPrice = 0;
let currentQuantity = 1;
let maxQuantity = 2;

function calculateTotal() {
  checkoutTotal.textContent = "Total: €" + (currentPrice * currentQuantity + 5);
}

shopGroups.forEach(function (group) {
  const shopCards = group.querySelector(".shop-cards");
  const previousButton = group.querySelector(".shop-slider-previous");
  const nextButton = group.querySelector(".shop-slider-next");

  function showThreeCards() {
    const cards = shopCards.querySelectorAll(".shop-card");

    cards.forEach(function (card, index) {
      if (index >= 3) {
        card.classList.add("shop-card-hidden");
      } else {
        card.classList.remove("shop-card-hidden");
      }
    });
  }

  if (shopCards.querySelectorAll(".shop-card").length > 3) {
    previousButton.addEventListener("click", function () {
      const cards = shopCards.querySelectorAll(".shop-card");
      const lastCard = cards[cards.length - 1];

      lastCard.remove();
      shopCards.prepend(lastCard);
      showThreeCards();
    });

    nextButton.addEventListener("click", function () {
      const firstCard = shopCards.querySelector(".shop-card");

      firstCard.remove();
      shopCards.append(firstCard);
      showThreeCards();
    });
  }

  showThreeCards();
});

shopBuyButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const productCard = button.closest(".shop-card");
    const productImage = productCard.querySelector(".shop-image img");
    const productPrice = productCard.querySelector(".shop-price");
    const priceValue = Number(productPrice.getAttribute("data-price"));
    currentPrice = priceValue;
    currentQuantity = 1;

    checkoutImage.src = productImage.src;
    checkoutImage.alt = productImage.alt;
    const productParagraphs = productCard.querySelectorAll("p");
    checkoutCategory.textContent =
      productCard.querySelector(".shop-category").textContent;
    if (
      checkoutCategory.textContent === "Jackets" ||
      checkoutCategory.textContent === "Coats"
    ) {
      maxQuantity = 2;
    } else if (
      checkoutCategory.textContent === "Knitwear" ||
      checkoutCategory.textContent === "Sweatshirts"
    ) {
      maxQuantity = 3;
    } else if (
      checkoutCategory.textContent === "Jeans" ||
      checkoutCategory.textContent === "Pants"
    ) {
      maxQuantity = 4;
    } else if (
      checkoutCategory.textContent === "Tops" ||
      checkoutCategory.textContent === "Skirts"
    ) {
      maxQuantity = 1;
    } else {
      maxQuantity = 2;
    }
    checkoutTitle.textContent = productCard.querySelector("h3").textContent;
    checkoutDescription.textContent = productParagraphs[1].textContent;
    checkoutPrice.textContent = productPrice.textContent;
    quantity.textContent = currentQuantity;
    sizeButtons.forEach(function (sizeButton) {
      sizeButton.classList.remove("size-selected");
    });
    if (checkoutCategory.textContent === "Bags") {
      sizeSelection.classList.add("checkout-view-hidden");
    } else {
      sizeSelection.classList.remove("checkout-view-hidden");
    }
    calculateTotal();
    productView.classList.remove("checkout-view-hidden");
    loginView.classList.add("checkout-view-hidden");
    checkoutOverlay.classList.add("modal-open");
  });
});

sizeButtons.forEach(function (sizeButton) {
  sizeButton.addEventListener("click", function () {
    sizeButtons.forEach(function (button) {
      button.classList.remove("size-selected");
    });
    sizeButton.classList.add("size-selected");
  });
});

decreaseQuantity.addEventListener("click", function () {
  if (currentQuantity > 1) {
    currentQuantity = currentQuantity - 1;
    quantity.textContent = currentQuantity;
    calculateTotal();
  }
});

increaseQuantity.addEventListener("click", function () {
  if (currentQuantity < maxQuantity) {
    currentQuantity = currentQuantity + 1;
    quantity.textContent = currentQuantity;
    calculateTotal();
  }
});

function showLoginRequired() {
  productView.classList.add("checkout-view-hidden");
  loginView.classList.remove("checkout-view-hidden");
}

addToBagButton.addEventListener("click", showLoginRequired);
cardPaymentButton.addEventListener("click", showLoginRequired);

checkoutCloseButton.addEventListener("click", function () {
  checkoutOverlay.classList.remove("modal-open");
});
