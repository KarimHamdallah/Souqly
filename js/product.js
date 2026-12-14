import { getProduct, getUser } from "./api.js";

// ================= Page elements =================

const pageError = document.getElementById("pageError");
const productDetails = document.getElementById("productDetails");
const quantityInput = document.getElementById("quantity");
const buyBtn = document.getElementById("buyBtn");
const buyMessage = document.getElementById("buyMessage");

const user = JSON.parse(localStorage.getItem("user"));
let currentProduct = null;

// ================= Show the product =================

function renderProduct(product) {
  document.title = `${product.title} · Souqly`;

  document.getElementById("breadcrumbCategory").textContent = product.category;
  document.getElementById("breadcrumbTitle").textContent = product.title;

  document.getElementById("productImage").src = product.image;
  document.getElementById("productImage").alt = product.title;
  document.getElementById("productCategory").textContent = product.category;
  document.getElementById("productTitle").textContent = product.title;
  document.getElementById("productPrice").textContent = `$${product.price}`;
  document.getElementById("productStock").textContent = `In stock: ${product.stock}`;
  document.getElementById("productDescription").textContent = product.description;

  quantityInput.max = product.stock;

  productDetails.hidden = false;
}

function showError(message) {
  pageError.textContent = message;
  pageError.hidden = false;
}

// ================= Buy rules =================

function showBuyMessage(message) {
  buyMessage.textContent = message;
  buyMessage.hidden = false;
}

function setupBuyButton(product) {
  if (user && product.sellerId === user.id) {
    buyBtn.disabled = true;
    quantityInput.disabled = true;
    showBuyMessage("This is your product. You can't buy it.");
    return;
  }

  if (product.stock === 0) {
    buyBtn.disabled = true;
    quantityInput.disabled = true;
    document.getElementById("productStock").textContent = "Out of stock";
    showBuyMessage("This product is out of stock.");
  }
}

buyBtn.addEventListener("click", () => {
  if (!user) {
    window.location.href = "login.html";
    return;
  }

  const quantity = Number(quantityInput.value);

  if (!Number.isInteger(quantity) || quantity < 1 || quantity > currentProduct.stock) {
    showBuyMessage(`Choose a quantity between 1 and ${currentProduct.stock}.`);
    return;
  }

  buyMessage.hidden = true;
});

// ================= Load the product =================

const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

if (!productId) {
  showError("No product selected.");
} else {
  getProduct(productId)
    .then((product) => {
      currentProduct = product;
      renderProduct(product);
      setupBuyButton(product);
      return getUser(product.sellerId);
    })
    .then((seller) => {
      document.getElementById("sellerName").textContent = seller.name;
    })
    .catch((error) => {
      showError("Product not found.");
    });
}
