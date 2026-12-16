import { getUsers, updateUser, getAllProducts, updateProduct, deleteProduct, getAllOrders } from "./api.js";

// ================= Logged-in user and page error =================

const user = JSON.parse(localStorage.getItem("user"));

const adminError = document.getElementById("adminError");

// ================= Tailwind classes shared by all badges and buttons =================

const badge = "rounded-full px-3 py-1 text-xs font-medium whitespace-nowrap";
const actionButton = "cursor-pointer rounded-lg border px-3 py-1.5 font-medium";

// ================= Show an error above the section =================

function showError(message) {
  adminError.textContent = message;
  adminError.hidden = false;
}

// ================= Users: Ban / Unban button (none for admins) =================

const usersBody = document.getElementById("usersBody");

function createUserAction(account) {
  if (account.role === "admin") {
    return "-";
  }

  if (account.isActive) {
    return `<button data-action="ban" data-id="${account.id}" class="${actionButton} border-red-300 text-red-600 hover:bg-red-50">Ban</button>`;
  }

  return `<button data-action="unban" data-id="${account.id}" class="${actionButton} border-green-300 text-green-700 hover:bg-green-50">Unban</button>`;
}

// ================= Users: build one table row =================

function createUserRow(account) {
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

// ================= Users: get them and show them =================

function loadUsers() {
  getUsers()
    .then((users) => {
      usersBody.innerHTML = users.map((account) => {
        return createUserRow(account);
      }).join("");
    })
    .catch((error) => {
      showError("Could not load the users. Please try again later.");
    });
}

// ================= Users: ban or unban (one listener for all the buttons) =================

usersBody.addEventListener("click", (e) => {
  const button = e.target.closest("button");
  if (!button) return;

  const isActive = button.dataset.action === "unban";

  updateUser(button.dataset.id, { isActive: isActive })
    .then((updatedUser) => {
      loadUsers();
    })
    .catch((error) => {
      showError("Could not update the user. Please try again.");
    });
});

// ================= Products: elements and seller names ({ sellerId: name }) =================

const productsBody = document.getElementById("productsBody");
const statusFilter = document.getElementById("statusFilter");

const sellerNames = {};

// ================= Products: build one table row =================

function createProductRow(product) {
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

// ================= Products: show all the rows =================

function renderProducts(products) {
  if (products.length === 0) {
    productsBody.innerHTML = `<tr><td colspan="6" class="p-8 text-center text-slate-500">No products here.</td></tr>`;
    return;
  }

  productsBody.innerHTML = products.map((product) => {
    return createProductRow(product);
  }).join("");
}

// ================= Products: get the seller names, then the products =================

function loadProducts() {
  getUsers()
    .then((users) => {
      users.forEach((account) => {
        sellerNames[account.id] = account.name;
      });
      return getAllProducts(statusFilter.value);
    })
    .then((products) => {
      renderProducts(products);
    })
    .catch((error) => {
      showError("Could not load the products. Please try again later.");
    });
}

// ================= Products: filter by approved / pending =================

statusFilter.addEventListener("change", () => {
  loadProducts();
});

// ================= Products: approve, reject or delete =================

productsBody.addEventListener("click", (e) => {
  const button = e.target.closest("button");
  if (!button) return;

  const productId = button.dataset.id;

  if (button.dataset.action === "delete") {
    const title = button.closest("tr").querySelector(".product-title").textContent;
    openDeleteDialog(productId, title);
    return;
  }

  const isApproved = button.dataset.action === "approve";

  updateProduct(productId, { isApproved: isApproved })
    .then((updatedProduct) => {
      loadProducts();
    })
    .catch((error) => {
      showError("Could not update the product. Please try again.");
    });
});

// ================= Delete: ask for confirmation first =================

const deleteDialog = document.getElementById("deleteDialog");

let productToDelete = null;

function openDeleteDialog(productId, title) {
  productToDelete = productId;
  document.getElementById("deleteTitle").textContent = title;
  deleteDialog.showModal();
}

// ================= Delete: cancel =================

document.getElementById("cancelDeleteBtn").addEventListener("click", () => {
  deleteDialog.close();
});

// ================= Delete: confirm =================

document.getElementById("confirmDeleteBtn").addEventListener("click", () => {
  deleteDialog.close();

  deleteProduct(productToDelete)
    .then(() => {
      loadProducts();
    })
    .catch((error) => {
      showError("Could not delete the product. Please try again.");
    });
});

// ================= Orders: table body =================

const ordersBody = document.getElementById("ordersBody");

// ================= Orders: date text → Dec 16, 2026 =================

function formatDate(date) {
  return new Date(date).toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

// ================= Orders: build one table row =================

function createOrderRow(order) {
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

// ================= Orders: show all the rows =================

function renderOrders(orders) {
  if (orders.length === 0) {
    ordersBody.innerHTML = `<tr><td colspan="6" class="p-8 text-center text-slate-500">No orders yet.</td></tr>`;
    return;
  }

  ordersBody.innerHTML = orders.map((order) => {
    return createOrderRow(order);
  }).join("");
}

// ================= Orders: get them and show them =================

function loadOrders() {
  getAllOrders()
    .then((orders) => {
      renderOrders(orders);
    })
    .catch((error) => {
      showError("Could not load the orders. Please try again later.");
    });
}

// ================= Sidebar: show one section, hide the others, load its data =================

const sectionButtons = document.querySelectorAll("[data-section]");

function showSection(name) {
  adminError.hidden = true;

  sectionButtons.forEach((button) => {
    const isActive = button.dataset.section === name;
    button.classList.toggle("bg-primary/10", isActive);
    button.classList.toggle("text-primary", isActive);
  });

  document.getElementById("usersSection").hidden = name !== "users";
  document.getElementById("productsSection").hidden = name !== "products";
  document.getElementById("ordersSection").hidden = name !== "orders";

  if (name === "users") loadUsers();
  if (name === "products") loadProducts();
  if (name === "orders") loadOrders();
}

// ================= Sidebar: click → open its section =================

sectionButtons.forEach((button) => {
  button.addEventListener("click", () => {
    showSection(button.dataset.section);
  });
});

// ================= Logout =================

document.getElementById("logoutBtn").addEventListener("click", () => {
  localStorage.removeItem("accessToken");
  localStorage.removeItem("user");
  window.location.href = "login.html";
});

// ================= First load: admins only =================

if (!user) {
  window.location.href = "login.html";
} else if (user.role !== "admin") {
  window.location.href = "../index.html";
} else {
  showSection("users");
}
