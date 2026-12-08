import { getProducts } from "./api.js";

const productsGrid = document.getElementById("productsGrid");
const productsCount = document.getElementById("productsCount");

// Build the HTML of one product card
function createCard(product) {
  return `
    <div class="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <img
        src="${product.image}"
        alt="${product.title}"
        class="aspect-square w-full bg-slate-100 object-cover"
      />
      <div class="flex flex-1 flex-col p-4">
        <p class="text-xs font-semibold tracking-wide text-primary uppercase">${product.category}</p>
        <h3 class="mt-1 font-semibold">${product.title}</h3>
        <p class="mt-1 font-bold text-price">$${product.price}</p>
        <a
          href="html/product.html?id=${product.id}"
          class="mt-4 rounded-lg border border-primary py-2 text-center text-sm font-semibold text-primary hover:bg-primary hover:text-white"
          >View details</a
        >
      </div>
    </div>
  `;
}

// Put all products in the grid
function renderProducts(products) {
  productsGrid.innerHTML = products.map(createCard).join("");
  productsCount.textContent = `Showing ${products.length} products`;
}

// Get approved products from json-server, then show them
getProducts()
  .then(function (products) {
    renderProducts(products);
  })
  .catch(function () {
    productsGrid.innerHTML = `<p class="text-sm text-red-600">Could not load products. Please try again later.</p>`;
  });
