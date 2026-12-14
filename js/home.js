import { getProducts } from "./api.js";

// ================= Products =================

const productsGrid = document.getElementById("productsGrid");
const productsCount = document.getElementById("productsCount");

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

function renderProducts(products) {
  productsGrid.innerHTML = products.map((product) => {
    return createCard(product);
  }).join("");
  productsCount.textContent = `Showing ${products.length} products`;
}

function showError() {
  productsGrid.innerHTML = `<p class="text-sm text-red-600">Could not load products. Please try again later.</p>`;
}

// ================= Category buttons =================

const categoryFilter = document.getElementById("categoryFilter");

const activeClasses = ["bg-primary", "text-white"];
const inactiveClasses = ["border", "border-slate-300", "text-slate-700", "bg-white", "hover:bg-slate-100"];

function buildCategoryButton(category, isActive) {
  const label = category[0].toUpperCase() + category.slice(1);
  const colors = (isActive ? activeClasses : inactiveClasses).join(" ");

  return `<button data-category="${category}" class="cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium ${colors}">${label}</button>`;
}

function renderCategories(products) {
  const categories = products.map((product) => {
    return product.category;
  });
  const uniqueCategories = [...new Set(categories)];

  const buttons = uniqueCategories.map((category) => {
    return buildCategoryButton(category, false);
  }).join("");

  categoryFilter.innerHTML = buildCategoryButton("all", true) + buttons;
}

function setActiveButton(activeButton) {
  categoryFilter.querySelectorAll("button").forEach((button) => {
    if (button === activeButton) {
      button.classList.remove(...inactiveClasses);
      button.classList.add(...activeClasses);
    } else {
      button.classList.remove(...activeClasses);
      button.classList.add(...inactiveClasses);
    }
  });
}

// ================= Filters (done by the backend) =================

const searchInput = document.getElementById("searchInput");
const minPriceInput = document.getElementById("minPrice");
const maxPriceInput = document.getElementById("maxPrice");
const sortSelect = document.getElementById("sortSelect");

const filters = {
  category: "",
  search: "",
  minPrice: "",
  maxPrice: "",
  order: "",
};

function loadProducts() {
  getProducts(filters)
    .then((products) => {
      renderProducts(products);
    })
    .catch((error) => {
      showError();
    });
}

categoryFilter.addEventListener("click", (e) => {
  const button = e.target.closest("button");
  if (!button) return;

  setActiveButton(button);

  const category = button.dataset.category;
  filters.category = category === "all" ? "" : category;
  loadProducts();
});

searchInput.addEventListener("input", () => {
  filters.search = searchInput.value.trim();
  loadProducts();
});

minPriceInput.addEventListener("input", () => {
  filters.minPrice = minPriceInput.value;
  loadProducts();
});

maxPriceInput.addEventListener("input", () => {
  filters.maxPrice = maxPriceInput.value;
  loadProducts();
});

sortSelect.addEventListener("change", () => {
  filters.order = sortSelect.value;
  loadProducts();
});

// ================= First load =================

getProducts()
  .then((products) => {
    renderCategories(products);
    renderProducts(products);
  })
  .catch((error) => {
    showError();
  });
