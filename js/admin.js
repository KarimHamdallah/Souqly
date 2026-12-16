import { getUsers, updateUser, getAllProducts, updateProduct, deleteProduct, getAllOrders } from "./api.js";

const user = JSON.parse(localStorage.getItem("user"));

const adminError = document.getElementById("adminError");

// ================= Shared classes =================

const badge = "rounded-full px-3 py-1 text-xs font-medium whitespace-nowrap";
const actionButton = "cursor-pointer rounded-lg border px-3 py-1.5 font-medium";

function showError(message)
{
  adminError.textContent = message;
  adminError.hidden = false;
}

// ================= Users =================

const usersBody = document.getElementById("usersBody");

function createUserAction(account)
{
  if(account.role === "admin")
  {
    return "-";
  }

  if(account.isActive)
  {
    return `<button data-action="ban" data-id="${account.id}" class="${actionButton} border-red-300 text-red-600 hover:bg-red-50">Ban</button>`;
  }

  return `<button data-action="unban" data-id="${account.id}" class="${actionButton} border-green-300 text-green-700 hover:bg-green-50">Unban</button>`;
}

function createUserRow(account)
{
  const status = account.isActive
    ? `<span class="${badge} bg-green-100 text-green-700">Active</span>`
    : `<span class="${badge} bg-red-100 text-red-600">Banned</span>`;

  return `
    <tr class="border-t border-slate-200">
      <td class="px-4 py-3 font-medium">${account.name}</td>
      <td class="px-4 py-3 text-slate-500">${account.email}</td>
      <td class="px-4 py-3 capitalize">${account.role}</td>
      <td class="px-4 py-3">${status}</td>
      <td class="px-4 py-3 text-right">${createUserAction(account)}</td>
    </tr>
  `;
}

// ================= Get users =================

function loadUsers()
{
  getUsers()
    .then(function(users)
    {
      usersBody.innerHTML = users.map(function(account)
      {
        return createUserRow(account);
      }).join("");
    })
    .catch(function(error)
    {
      showError("Could not load the users. Please try again later.");
    });
}

// ================= Ban and unban =================

usersBody.addEventListener("click", function(e)
{
  const button = e.target.closest("button");
  if(!button) return;

  const isActive = button.dataset.action === "unban";

  updateUser(button.dataset.id, { isActive: isActive })
    .then(function(updatedUser)
    {
      loadUsers();
    })
    .catch(function(error)
    {
      showError("Could not update the user. Please try again.");
    });
});

// ================= Products =================

const productsBody = document.getElementById("productsBody");
const statusFilter = document.getElementById("statusFilter");

const sellerNames = {};

function createProductRow(product)
{
  const status = product.isApproved
    ? `<span class="${badge} bg-green-100 text-green-700">Approved</span>`
    : `<span class="${badge} bg-amber-100 text-amber-700">Pending</span>`;

  const approvalButton = product.isApproved
    ? `<button data-action="reject" data-id="${product.id}" class="${actionButton} border-amber-300 text-amber-700 hover:bg-amber-50">Reject</button>`
    : `<button data-action="approve" data-id="${product.id}" class="${actionButton} border-primary text-primary hover:bg-primary/10">Approve</button>`;

  return `
    <tr class="border-t border-slate-200">
      <td class="px-4 py-3">
        <div class="flex items-center gap-3 font-medium">
          <img src="${product.image}" alt="" class="size-12 rounded-lg bg-slate-100 object-cover" />
          <span class="product-title">${product.title}</span>
        </div>
      </td>
      <td class="px-4 py-3 text-slate-500">${sellerNames[product.sellerId] || "Unknown seller"}</td>
      <td class="px-4 py-3 font-bold text-price">$${product.price}</td>
      <td class="px-4 py-3">${product.stock}</td>
      <td class="px-4 py-3">${status}</td>
      <td class="px-4 py-3">
        <div class="flex justify-end gap-2">
          ${approvalButton}
          <button data-action="delete" data-id="${product.id}" class="${actionButton} border-red-300 text-red-600 hover:bg-red-50">Delete</button>
        </div>
      </td>
    </tr>
  `;
}

// ================= Show products =================

function renderProducts(products)
{
  if(products.length === 0)
  {
    productsBody.innerHTML = `<tr><td colspan="6" class="p-8 text-center text-slate-500">No products here.</td></tr>`;
    return;
  }

  productsBody.innerHTML = products.map(function(product)
  {
    return createProductRow(product);
  }).join("");
}

// ================= Get seller names then products =================

function loadProducts()
{
  getUsers()
    .then(function(users)
    {
      users.forEach(function(account)
      {
        sellerNames[account.id] = account.name;
      });
      return getAllProducts(statusFilter.value);
    })
    .then(function(products)
    {
      renderProducts(products);
    })
    .catch(function(error)
    {
      showError("Could not load the products. Please try again later.");
    });
}

// ================= Status filter =================

statusFilter.addEventListener("change", function()
{
  loadProducts();
});

// ================= Approve, reject and delete buttons =================

productsBody.addEventListener("click", function(e)
{
  const button = e.target.closest("button");
  if(!button) return;

  const productId = button.dataset.id;

  if(button.dataset.action === "delete")
  {
    const title = button.closest("tr").querySelector(".product-title").textContent;
    openDeleteDialog(productId, title);
    return;
  }

  const isApproved = button.dataset.action === "approve";

  updateProduct(productId, { isApproved: isApproved })
    .then(function(updatedProduct)
    {
      loadProducts();
    })
    .catch(function(error)
    {
      showError("Could not update the product. Please try again.");
    });
});

// ================= Delete dialog =================

const deleteDialog = document.getElementById("deleteDialog");

let productToDelete = null;

function openDeleteDialog(productId, title)
{
  productToDelete = productId;
  document.getElementById("deleteTitle").textContent = title;
  deleteDialog.showModal();
}

document.getElementById("cancelDeleteBtn").addEventListener("click", function()
{
  deleteDialog.close();
});

document.getElementById("confirmDeleteBtn").addEventListener("click", function()
{
  deleteDialog.close();

  deleteProduct(productToDelete)
    .then(function()
    {
      loadProducts();
    })
    .catch(function(error)
    {
      showError("Could not delete the product. Please try again.");
    });
});

// ================= Orders =================

const ordersBody = document.getElementById("ordersBody");

function formatDate(date)
{
  return new Date(date).toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function createOrderRow(order)
{
  return `
    <tr class="border-t border-slate-200">
      <td class="px-4 py-3 text-slate-500">#${order.id}</td>
      <td class="px-4 py-3 font-medium">${order.product ? order.product.title : "Deleted product"}</td>
      <td class="px-4 py-3">${order.user ? order.user.name : "Unknown buyer"}</td>
      <td class="px-4 py-3 whitespace-nowrap">${formatDate(order.date)}</td>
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
    ordersBody.innerHTML = `<tr><td colspan="6" class="p-8 text-center text-slate-500">No orders yet.</td></tr>`;
    return;
  }

  ordersBody.innerHTML = orders.map(function(order)
  {
    return createOrderRow(order);
  }).join("");
}

// ================= Get orders =================

function loadOrders()
{
  getAllOrders()
    .then(function(orders)
    {
      renderOrders(orders);
    })
    .catch(function(error)
    {
      showError("Could not load the orders. Please try again later.");
    });
}

// ================= Sidebar: show one section and hide the others =================

const sectionButtons = document.querySelectorAll("[data-section]");

function showSection(name)
{
  adminError.hidden = true;

  sectionButtons.forEach(function(button)
  {
    const isActive = button.dataset.section === name;
    button.classList.toggle("bg-primary/10", isActive);
    button.classList.toggle("text-primary", isActive);
  });

  document.getElementById("usersSection").hidden = name !== "users";
  document.getElementById("productsSection").hidden = name !== "products";
  document.getElementById("ordersSection").hidden = name !== "orders";

  if(name === "users") loadUsers();
  if(name === "products") loadProducts();
  if(name === "orders") loadOrders();
}

sectionButtons.forEach(function(button)
{
  button.addEventListener("click", function()
  {
    showSection(button.dataset.section);
  });
});

// ================= Logout =================

document.getElementById("logoutBtn").addEventListener("click", function()
{
  localStorage.removeItem("accessToken");
  localStorage.removeItem("user");
  window.location.href = "login.html";
});

// ================= Start: only admin can open this page =================

if(!user)
{
  window.location.href = "login.html";
}
else if(user.role !== "admin")
{
  window.location.href = "../index.html";
}
else
{
  showSection("users");
}
