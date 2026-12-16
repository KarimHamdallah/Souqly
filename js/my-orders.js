import { getUserOrders } from "./api.js";

// ================= Page elements and logged-in user =================

const ordersTable = document.getElementById("ordersTable");
const ordersBody = document.getElementById("ordersBody");
const pageMessage = document.getElementById("pageMessage");

const user = JSON.parse(localStorage.getItem("user"));

// ================= Product image and title (the product may be deleted) =================

function createProductCell(product) {
  if (!product) {
    return `<span class="text-slate-400">Product no longer available</span>`;
  }

  return `
    <a href="product.html?id=${product.id}" class="flex items-center gap-3 font-medium hover:text-primary">
      <img src="${product.image}" alt="" class="size-12 rounded-lg bg-slate-100 object-cover" />
      ${product.title}
    </a>
  `;
}

// ================= Date text → Dec 16, 2026 =================

function formatDate(date) {
  return new Date(date).toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

// ================= Build one table row =================

function createRow(order) {
  return `
    <tr class="border-t border-slate-200">
      <td class="px-4 py-3 text-slate-500">#${order.id}</td>
      <td class="px-4 py-3">${createProductCell(order.product)}</td>
      <td class="px-4 py-3 whitespace-nowrap">${formatDate(order.date)}</td>
      <td class="px-4 py-3">${order.quantity}</td>
      <td class="px-4 py-3 font-bold text-price">$${order.totalAmount.toFixed(2)}</td>
    </tr>
  `;
}

// ================= Show all the orders =================

function renderOrders(orders) {
  if (orders.length === 0) {
    showMessage("You have no orders yet.");
    return;
  }

  ordersBody.innerHTML = orders.map((order) => {
    return createRow(order);
  }).join("");

  ordersTable.hidden = false;
}

// ================= Message instead of the table (empty or error) =================

function showMessage(message) {
  pageMessage.textContent = message;
  pageMessage.hidden = false;
}

// ================= First load: guests go to login, users see their orders =================

if (!user) {
  window.location.href = "login.html";
} else {
  getUserOrders(user.id)
    .then((orders) => {
      renderOrders(orders);
    })
    .catch((error) => {
      showMessage("Could not load your orders. Please try again later.");
    });
}
