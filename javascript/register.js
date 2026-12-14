const forma = document.querySelector(".register-form");
const emriPlote = document.querySelector("#full-name");
const emaili = document.querySelector("#email");
const fjalekalimi = document.querySelector("#password");
const shfaqFjalekalimin = document.querySelector("#show-password");
const mesazhi = document.querySelector(".register-message");

shfaqFjalekalimin.addEventListener("change", function () {
  if (shfaqFjalekalimin.checked) {
    fjalekalimi.setAttribute("type", "text");
  } else {
    fjalekalimi.setAttribute("type", "password");
  }
});

forma.addEventListener("submit", function (ngjarja) {
  ngjarja.preventDefault();

  if (
    emriPlote.value.trim() === "" ||
    emaili.value.trim() === "" ||
    fjalekalimi.value.trim() === ""
  ) {
    mesazhi.textContent = "Please complete all fields.";
    return;
  }

  mesazhi.textContent =
    "Your information is valid. Account creation is not connected yet.";
});
