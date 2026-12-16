import { loginUser } from "./api.js";

// ================= Page elements =================

const form = document.getElementById("loginForm");
const loginError = document.getElementById("loginError");
const successMessage = document.getElementById("successMessage");

// ================= Message after register =================

const params = new URLSearchParams(window.location.search);

if(params.get("registered") === "true")
{
  successMessage.hidden = false;
}

// ================= Show error with shake animation =================

function showError(message)
{
  loginError.textContent = message;
  loginError.hidden = false;

  loginError.classList.remove("animate-shake");
  void loginError.offsetWidth;
  loginError.classList.add("animate-shake");
}

// ================= Login form =================

form.addEventListener("submit", function(e)
{
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  loginError.hidden = true;
  successMessage.hidden = true;

  loginUser(email, password)
    .then(function(data)
    {
      // ================= Check if user is banned =================
      if(data.user.isActive === false)
      {
        showError("Your account has been banned.");
        return;
      }

      // ================= Save user in local storage =================
      localStorage.setItem("accessToken", data.accessToken);
      localStorage.setItem("user", JSON.stringify(data.user));

      if(data.user.role === "admin")
      {
        window.location.href = "admin.html";
      }
      else
      {
        window.location.href = "../index.html";
      }
    })
    .catch(function(error)
    {
      if(error.status === 400)
      {
        showError("Incorrect email or password.");
      }
      else
      {
        showError("Something went wrong. Please try again.");
      }
    });
});
