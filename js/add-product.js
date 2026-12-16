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

const user = JSON.parse(localStorage.getItem("user"));

// ================= If there is id in the url then it is edit =================

const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

let imageBase64 = "";

function showError(message)
{
  formError.textContent = message;
  formError.hidden = false;
}

// ================= Convert image to Base64 =================

const MAX_IMAGE_SIZE = 1024 * 1024;

imageInput.addEventListener("change", function()
{
  const file = imageInput.files[0];
  if(!file) return;

  formError.hidden = true;

  if(file.size > MAX_IMAGE_SIZE)
  {
    showError("The image must be smaller than 1 MB.");
    imageInput.value = "";
    return;
  }

  const reader = new FileReader();

  reader.addEventListener("load", function()
  {
    imageBase64 = reader.result;
    imagePreview.src = imageBase64;
    imagePreview.hidden = false;
  });

  reader.readAsDataURL(file);
});

// ================= Fill the form for edit =================

function fillForm(product)
{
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

// ================= Save product (add or edit) =================

function saveProduct(product)
{
  if(productId)
  {
    return updateProduct(productId, product);
  }

  return addProduct({ ...product, sellerId: user.id, isApproved: false });
}

// ================= Submit form =================

form.addEventListener("submit", function(e)
{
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

  if(!product.title || !product.description)
  {
    showError("Title and description can't be empty.");
    return;
  }

  saveBtn.disabled = true;

  saveProduct(product)
    .then(function(savedProduct)
    {
      window.location.href = "my-products.html?saved=true";
    })
    .catch(function(error)
    {
      showError("Could not save the product. Please try again.");
      saveBtn.disabled = false;
    });
});

// ================= Start =================

if(!user)
{
  window.location.href = "login.html";
}
else if(productId)
{
  getProduct(productId)
    .then(function(product)
    {
      if(product.sellerId !== user.id)
      {
        showError("You can only edit your own products.");
        return;
      }
      fillForm(product);
    })
    .catch(function(error)
    {
      showError("Product not found.");
    });
}
else
{
  form.hidden = false;
}
