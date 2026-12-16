import { addUser } from "./api.js";

// ================= Page elements =================

const form = document.getElementById("registerForm");
const confirmPasswordError = document.getElementById("confirmPasswordError");
const emailError = document.getElementById("emailError");

// ================= Submit the register form =================

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;

  // ================= Clear the old errors =================
  confirmPasswordError.textContent = "";
  confirmPasswordError.hidden = true;
  emailError.textContent = "";
  emailError.hidden = true;

  // ================= The two passwords must match =================
  if (password !== confirmPassword) {
    confirmPasswordError.textContent = "Passwords do not match.";
    confirmPasswordError.hidden = false;

    // ================= Replay the shake (offsetWidth makes the browser notice the removal) =================
    confirmPasswordError.classList.remove("animate-shake");
    void confirmPasswordError.offsetWidth;
    confirmPasswordError.classList.add("animate-shake");

    return;
  }

  // ================= Create the account, then go to login =================
  addUser(name, email, password)
    .then(function (data) {
      window.location.href = "login.html?registered=true";
    })
    .catch(function (error) {
      // ================= 400 = the email is already used =================
      if (error.status === 400) {
        emailError.textContent = "This email is already registered.";
      } else {
        emailError.textContent = "Something went wrong. Please try again.";
      }
      emailError.hidden = false;

      emailError.classList.remove("animate-shake");
      void emailError.offsetWidth;
      emailError.classList.add("animate-shake");
    });
});
