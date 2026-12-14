const loginForm = document.querySelector(".login-form");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const showPasswordInput = document.querySelector("#show-password");
const loginMessage = document.querySelector(".login-message");

showPasswordInput.addEventListener("change", function () {
  if (showPasswordInput.checked) {
    passwordInput.setAttribute("type", "text");
  } else {
    passwordInput.setAttribute("type", "password");
  }
});

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  if (emailInput.value.trim() === "" || passwordInput.value.trim() === "") {
    loginMessage.textContent = "Please complete all fields.";
    return;
  }

  loginMessage.textContent =
    "Your information is valid. Login is not connected yet.";
});
