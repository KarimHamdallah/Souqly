import { loginUser } from "./api.js";

// ================= Page elements =================

const form = document.getElementById("loginForm");
const loginError = document.getElementById("loginError");
const successMessage = document.getElementById("successMessage");

// ================= Coming from register? Show the success message =================

const params = new URLSearchParams(window.location.search);

if (params.get("registered") === "true") {
  successMessage.hidden = false;
}

// ================= Show an error and replay its shake animation =================

function showError(message) {
  loginError.textContent = message;
  loginError.hidden = false;

  loginError.classList.remove("animate-shake");
  void loginError.offsetWidth;
  loginError.classList.add("animate-shake");
}

// ================= Submit the login form =================

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  loginError.hidden = true;
  successMessage.hidden = true;

  loginUser(email, password)
    .then(function (data) {
      // ================= Banned users can't log in =================
      if (data.user.isActive === false) {
        showError("Your account has been banned.");
        return;
      }

      // ================= Remember the user for the other pages =================
      localStorage.setItem("accessToken", data.accessToken);
      localStorage.setItem("user", JSON.stringify(data.user));

      // ================= Admin → dashboard, user → home =================
      if (data.user.role === "admin") {
        window.location.href = "admin.html";
      } else {
        window.location.href = "../index.html";
      }
    })
    .catch(function (error) {
      // ================= 400 = wrong email or password =================
      if (error.status === 400) {
        showError("Incorrect email or password.");
      } else {
        showError("Something went wrong. Please try again.");
      }
    });
});
