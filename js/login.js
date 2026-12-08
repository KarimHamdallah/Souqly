import { loginUser } from "./api.js";

const form = document.getElementById("loginForm");
const loginError = document.getElementById("loginError");
const successMessage = document.getElementById("successMessage");

// Show the success message if we came from the register page (login.html?registered=true)
const params = new URLSearchParams(window.location.search);

if (params.get("registered") === "true") {
  successMessage.hidden = false;
}

// Show an error message and shake it
function showError(message) {
  loginError.textContent = message;
  loginError.hidden = false;

  loginError.classList.remove("animate-shake");
  void loginError.offsetWidth; // forces the browser to notice the removal
  loginError.classList.add("animate-shake");
}

// Runs when "Login" is clicked
form.addEventListener("submit", function (e) {
  e.preventDefault(); // stop the page from reloading

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  // Clear old messages
  loginError.hidden = true;
  successMessage.hidden = true;

  loginUser(email, password)
    .then(function (data) {
      // data = { accessToken, user }

      // Admin banned this account
      if (data.user.isActive === false) {
        showError("Your account has been banned.");
        return;
      }

      // Save the logged-in user so other pages know who is logged in
      localStorage.setItem("accessToken", data.accessToken);
      localStorage.setItem("user", JSON.stringify(data.user));

      // Go to the home page
      window.location.href = "../index.html";
    })
    .catch(function (error) {
      if (error.status === 400) {
        // Email not found or wrong password
        showError("Incorrect email or password.");
      } else {
        // Server is off, or something else went wrong
        showError("Something went wrong. Please try again.");
      }
    });
});
