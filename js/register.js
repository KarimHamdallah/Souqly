import { addUser } from "./api.js";

const form = document.getElementById("registerForm");
const confirmPasswordError = document.getElementById("confirmPasswordError");
const emailError = document.getElementById("emailError");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;

  // Clear error messages
  confirmPasswordError.textContent = "";
  confirmPasswordError.hidden = true;
  emailError.textContent = "";
  emailError.hidden = true;

  // check password and confirm password match
  if (password !== confirmPassword) {
    confirmPasswordError.textContent = "Passwords do not match.";
    confirmPasswordError.hidden = false;

    // Shake the message: remove the class if present, then add it again so it replays every time
    confirmPasswordError.classList.remove("animate-shake");
    void confirmPasswordError.offsetWidth; // forces the browser to notice the removal
    confirmPasswordError.classList.add("animate-shake");

    return;
  }

  addUser(name, email, password)
    .then(function (data) {
      // Account created -> go to the login page
      window.location.href = "login.html?registered=true";
    })
    .catch(function (error) {
      if (error.status === 400) {
        emailError.textContent = "This email is already registered.";
      } else {
        emailError.textContent = "Something went wrong. Please try again.";
      }
      emailError.hidden = false;

      // Shake the message: remove the class if present, then add it again so it replays every time
      emailError.classList.remove("animate-shake");
      void emailError.offsetWidth; // forces the browser to notice the removal
      emailError.classList.add("animate-shake");
    });
});
