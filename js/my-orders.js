import { getUserOrders } from "./api.js";

// ================= Page elements =================

const ordersTable = document.getElementById("ordersTable");
const ordersBody = document.getElementById("ordersBody");
const pageMessage = document.getElementById("pageMessage");

const user = JSON.parse(localStorage.getItem("user"));

// ================= Product image and title =================

function createProductCell(product)
{
  if(!product)
  {
    return `<span class="text-slate-400">Product no longer available</span>`;
  }

  return `
    <a href="product.html?id=${product.id}" class="flex items-center gap-3 font-medium hover:text-primary">
      <img src="${product.image}" alt="" class="size-12 rounded-lg bg-slate-100 object-cover" />
      ${product.title}
    </a>
  `;
}

// ================= Date format =================

function formatDate(date)
{
  return new Date(date).toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

// ================= Create table row =================

function createRow(order)
{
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

// ================= Show orders =================

function renderOrders(orders)
{
  if(orders.length === 0)
  {
    showMessage("You have no orders yet.");
    return;
  }

  ordersBody.innerHTML = orders.map(function(order)
  {
    return createRow(order);
  }).join("");

  ordersTable.hidden = false;
}

// ================= Show message =================

function showMessage(message)
{
  pageMessage.textContent = message;
  pageMessage.hidden = false;
}

// ================= Start =================

if(!user)
{
  window.location.href = "login.html";
}
else
{
  getUserOrders(user.id)
    .then(function(orders)
    {
      renderOrders(orders);
    })
    .catch(function(error)
    {
      showMessage("Could not load your orders. Please try again later.");
    });
}
