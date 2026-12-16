// ================= Who is logged in? (null = guest) =================

const user = JSON.parse(localStorage.getItem("user"));

const guestLinks = document.getElementById("guestLinks");
const userLinks = document.getElementById("userLinks");

// ================= Logged in → show the user menu =================

if (user) {
  guestLinks.hidden = true;
  userLinks.hidden = false;

  document.getElementById("userName").textContent = user.name;

  const startSellingLink = document.getElementById("startSellingLink");
  if (startSellingLink) {
    startSellingLink.href = "html/add-product.html";
  }
}

// ================= Close the user menu when clicking outside it =================

const userMenu = document.getElementById("userMenu");

document.addEventListener("click", (e) => {
  if (!userMenu.contains(e.target)) {
    userMenu.open = false;
  }
});

// ================= Logout: forget the user, then go to the home page =================

document.getElementById("logoutBtn").addEventListener("click", () => {
  localStorage.removeItem("accessToken");
  localStorage.removeItem("user");
  window.location.href = document.getElementById("homeLink").href;
});
