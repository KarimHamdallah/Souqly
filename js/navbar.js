const user = JSON.parse(localStorage.getItem("user"));

const guestLinks = document.getElementById("guestLinks");
const userLinks = document.getElementById("userLinks");

// ================= Show user menu if logged in =================

if(user)
{
  guestLinks.hidden = true;
  userLinks.hidden = false;

  document.getElementById("userName").textContent = user.name;

  const startSellingLink = document.getElementById("startSellingLink");
  if(startSellingLink)
  {
    startSellingLink.href = "html/add-product.html";
  }
}

// ================= Close the menu when I click outside it =================

const userMenu = document.getElementById("userMenu");

document.addEventListener("click", function(e)
{
  if(!userMenu.contains(e.target))
  {
    userMenu.open = false;
  }
});

// ================= Logout =================

document.getElementById("logoutBtn").addEventListener("click", function()
{
  localStorage.removeItem("accessToken");
  localStorage.removeItem("user");
  window.location.href = document.getElementById("homeLink").href;
});
