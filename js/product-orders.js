import { getProduct, getProductOrders } from "./api.js";

// ================= Page elements =================

const productCard = document.getElementById("productCard");
const ordersTable = document.getElementById("ordersTable");
const ordersBody = document.getElementById("ordersBody");
const pageMessage = document.getElementById("pageMessage");

const user = JSON.parse(localStorage.getItem("user"));

const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

// ================= Show message =================

function showMessage(message)
{
  pageMessage.textContent = message;
  pageMessage.hidden = false;
}

// ================= Show product =================

function renderProduct(product)
{
  document.getElementById("productImage").src = product.image;
  document.getElementById("productTitle").textContent = product.title;
  document.getElementById("productPrice").textContent = `$${product.price}`;
  document.getElementById("productStock").textContent = `Current stock: ${product.stock}`;
  document.getElementById("editLink").href = `add-product.html?id=${product.id}`;

  productCard.hidden = false;
}

// ================= Create table row =================

function createRow(order)
{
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

// ================= Show orders =================

function renderOrders(orders)
{
  if(orders.length === 0)
  {
    showMessage("No orders for this product yet.");
    return;
  }

  ordersBody.innerHTML = orders.map(function(order)
  {
    return createRow(order);
  }).join("");

  // ================= Total units and money =================
  let totalUnits = 0;
  let totalRevenue = 0;

  orders.forEach(function(order)
  {
    totalUnits += order.quantity;
    totalRevenue += order.totalAmount;
  });

  document.getElementById("totalUnits").textContent = totalUnits;
  document.getElementById("totalRevenue").textContent = `$${totalRevenue.toFixed(2)}`;

  ordersTable.hidden = false;
}

// ================= Get orders =================

function loadOrders()
{
  getProductOrders(productId)
    .then(function(orders)
    {
      renderOrders(orders);
    })
    .catch(function(error)
    {
      showMessage("Could not load the orders. Please try again later.");
    });
}

// ================= Start: only the seller can see the orders =================

if(!user)
{
  window.location.href = "login.html";
}
else if(!productId)
{
  showMessage("No product selected.");
}
else
{
  getProduct(productId)
    .then(function(product)
    {
      if(product.sellerId !== user.id)
      {
        showMessage("You can only see the orders of your own products.");
        return;
      }
      renderProduct(product);
      loadOrders();
    })
    .catch(function(error)
    {
      showMessage("Product not found.");
    });
}
