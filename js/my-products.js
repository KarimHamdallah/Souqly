import { getSellerProducts } from "./api.js";

// ================= Page elements and logged-in user =================

const productsTable = document.getElementById("productsTable");
const productsBody = document.getElementById("productsBody");
const pageMessage = document.getElementById("pageMessage");

const user = JSON.parse(localStorage.getItem("user"));

// ================= Approved / Pending badge =================

function createStatus(isApproved) {
  if (isApproved) {
    return `<span class="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">Approved</span>`;
  }

  return `<span class="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium whitespace-nowrap text-amber-700">Pending review</span>`;
}

// ================= Build one table row, with Edit and View orders links =================

function createRow(product) {
  return `
    <tr class="border-t border-slate-200">
      <td class="px-4 py-3">
        <div class="flex items-center gap-3 font-medium">
          <img src="${product.image}" alt="" class="size-12 rounded-lg bg-slate-100 object-cover" />
          ${product.title}
        </div>
      </td>
      <td class="px-4 py-3 font-bold text-price">$${product.price}</td>
      <td class="px-4 py-3">${product.stock}</td>
      <td class="px-4 py-3">${createStatus(product.isApproved)}</td>
      <td class="px-4 py-3">
        <div class="flex justify-end gap-2">
          <a href="add-product.html?id=${product.id}" class="rounded-lg border border-slate-300 px-3 py-1.5 font-medium hover:bg-slate-100">Edit</a>
          <a href="product-orders.html?id=${product.id}" class="rounded-lg border border-primary px-3 py-1.5 font-medium whitespace-nowrap text-primary hover:bg-primary hover:text-white">View orders</a>
        </div>
      </td>
    </tr>
  `;
}

// ================= Show all the products =================

function renderProducts(products) {
  if (products.length === 0) {
    showMessage("You have no products yet.");
    return;
  }

  productsBody.innerHTML = products.map((product) => {
    return createRow(product);
  }).join("");

  productsTable.hidden = false;
}

// ================= Message instead of the table (empty or error) =================

function showMessage(message) {
  pageMessage.textContent = message;
  pageMessage.hidden = false;
}

// ================= Coming from add / edit? Show the saved message =================

const params = new URLSearchParams(window.location.search);

if (params.get("saved") === "true") {
  document.getElementById("savedMessage").hidden = false;
}

// ================= First load: guests go to login, sellers see their products =================

if (!user) {
  window.location.href = "login.html";
} else {
  getSellerProducts(user.id)
    .then((products) => {
      renderProducts(products);
    })
    .catch((error) => {
      showMessage("Could not load your products. Please try again later.");
    });
}
