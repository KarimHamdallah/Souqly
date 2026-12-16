import { getProduct, addProduct, updateProduct } from "./api.js";

// ================= Page elements =================

const form = document.getElementById("productForm");
const formError = document.getElementById("formError");
const titleInput = document.getElementById("title");
const descriptionInput = document.getElementById("description");
const categoryInput = document.getElementById("category");
const priceInput = document.getElementById("price");
const stockInput = document.getElementById("stock");
const imageInput = document.getElementById("image");
const imagePreview = document.getElementById("imagePreview");
const saveBtn = document.getElementById("saveBtn");

// ================= Logged-in user =================

const user = JSON.parse(localStorage.getItem("user"));

// ================= Add or edit? (?id=5 in the URL = edit product 5) =================

const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

let imageBase64 = "";

// ================= Show an error above the form =================

function showError(message) {
  formError.textContent = message;
  formError.hidden = false;
}

// ================= Image → Base64 text, with a preview (max 1 MB) =================

const MAX_IMAGE_SIZE = 1024 * 1024;

imageInput.addEventListener("change", () => {
  const file = imageInput.files[0];
  if (!file) return;

  formError.hidden = true;

  if (file.size > MAX_IMAGE_SIZE) {
    showError("The image must be smaller than 1 MB.");
    imageInput.value = "";
    return;
  }

  const reader = new FileReader();

  reader.addEventListener("load", () => {
    imageBase64 = reader.result;
    imagePreview.src = imageBase64;
    imagePreview.hidden = false;
  });

  reader.readAsDataURL(file);
});

// ================= Edit mode: fill the form with the old data =================

function fillForm(product) {
  document.title = "Edit product · Souqly";
  document.getElementById("pageTitle").textContent = "Edit product";
  document.getElementById("approvalNote").hidden = true;

  titleInput.value = product.title;
  descriptionInput.value = product.description;
  categoryInput.value = product.category;
  priceInput.value = product.price;
  stockInput.value = product.stock;

  imageBase64 = product.image;
  imagePreview.src = product.image;
  imagePreview.hidden = false;
  imageInput.required = false;

  form.hidden = false;
}

// ================= Edit → PATCH, add → POST (waits for admin approval) =================

function saveProduct(product) {
  if (productId) {
    return updateProduct(productId, product);
  }

  return addProduct({ ...product, sellerId: user.id, isApproved: false });
}

// ================= Submit: collect the form, save, then go to My products =================

form.addEventListener("submit", (e) => {
  e.preventDefault();
  formError.hidden = true;

  const product = {
    title: titleInput.value.trim(),
    description: descriptionInput.value.trim(),
    category: categoryInput.value,
    price: Number(priceInput.value),
    stock: Number(stockInput.value),
    image: imageBase64,
  };

  if (!product.title || !product.description) {
    showError("Title and description can't be empty.");
    return;
  }

  saveBtn.disabled = true;

  saveProduct(product)
    .then((savedProduct) => {
      window.location.href = "my-products.html?saved=true";
    })
    .catch((error) => {
      showError("Could not save the product. Please try again.");
      saveBtn.disabled = false;
    });
});

// ================= First load: login needed, and you edit only your own products =================

if (!user) {
  window.location.href = "login.html";
} else if (productId) {
  getProduct(productId)
    .then((product) => {
      if (product.sellerId !== user.id) {
        showError("You can only edit your own products.");
        return;
      }
      fillForm(product);
    })
    .catch((error) => {
      showError("Product not found.");
    });
} else {
  form.hidden = false;
}
