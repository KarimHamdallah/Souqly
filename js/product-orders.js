import { getProduct, getProductOrders } from "./api.js";

// ================= Page elements and logged-in user =================

const productCard = document.getElementById("productCard");
const ordersTable = document.getElementById("ordersTable");
const ordersBody = document.getElementById("ordersBody");
const pageMessage = document.getElementById("pageMessage");

const user = JSON.parse(localStorage.getItem("user"));

// ================= Which product? (the id in the URL) =================

const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

// ================= Message instead of the table (empty or error) =================

function showMessage(message) {
  pageMessage.textContent = message;
  pageMessage.hidden = false;
}

// ================= Show the product card =================

function renderProduct(product) {
  document.getElementById("productImage").src = product.image;
  document.getElementById("productTitle").textContent = product.title;
  document.getElementById("productPrice").textContent = `$${product.price}`;
  document.getElementById("productStock").textContent = `Current stock: ${product.stock}`;
  document.getElementById("editLink").href = `add-product.html?id=${product.id}`;

  productCard.hidden = false;
}

// ================= Build one table row =================

function createRow(order) {
  const buyerName = order.user ? order.user.name : "Unknown buyer";

  return `
    <tr class="border-t border-slate-200">
      <td class="px-4 py-3 text-slate-500">#${order.id}</td>
      <td class="px-4 py-3 font-medium">${buyerName}</td>
      <td class="px-4 py-3">${order.quantity}</td>
      <td class="px-4 py-3 text-right font-bold text-price">$${order.totalAmount.toFixed(2)}</td>
    </tr>
  `;
}

// ================= Show all the orders =================

function renderOrders(orders) {
  if (orders.length === 0) {
    showMessage("No orders for this product yet.");
    return;
  }

  ordersBody.innerHTML = orders.map((order) => {
    return createRow(order);
  }).join("");

  // ================= Summary: total units and revenue =================
  let totalUnits = 0;
  let totalRevenue = 0;

  orders.forEach((order) => {
    totalUnits += order.quantity;
    totalRevenue += order.totalAmount;
  });

  document.getElementById("totalUnits").textContent = totalUnits;
  document.getElementById("totalRevenue").textContent = `$${totalRevenue.toFixed(2)}`;

  ordersTable.hidden = false;
}

// ================= Get the orders from the backend =================

function loadOrders() {
  getProductOrders(productId)
    .then((orders) => {
      renderOrders(orders);
    })
    .catch((error) => {
      showMessage("Could not load the orders. Please try again later.");
    });
}

// ================= First load: only the seller of this product can see its orders =================

if (!user) {
  window.location.href = "login.html";
} else if (!productId) {
  showMessage("No product selected.");
} else {
  getProduct(productId)
    .then((product) => {
      if (product.sellerId !== user.id) {
        showMessage("You can only see the orders of your own products.");
        return;
      }
      renderProduct(product);
      loadOrders();
    })
    .catch((error) => {
      showMessage("Product not found.");
    });
}
