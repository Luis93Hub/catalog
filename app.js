const products = [
  {
    id: "aon-pr-250",
    name: "Impresora térmica AON PR-250",
    category: "Impresoras",
    type: "80 mm · USB/LAN",
    description: "Modelo AO-PR-1001",
    price: 55.57,
    currency: "USD",
    badge: "AON",
    image: "assets/images/products/aon-pr-250.png",
    alt: "Impresora térmica AON PR-250",
  },
  {
    id: "aon-pr-200",
    name: "Impresora térmica AON PR-200",
    category: "Impresoras",
    type: "80 mm · USB",
    description: "Modelo AO-PR-1000",
    price: 51.45,
    currency: "USD",
    badge: "AON",
    image: "assets/images/products/aon-pr-200.jpeg",
    alt: "Impresora térmica AON PR-200",
  },
  {
    id: "aon-hs-150",
    name: "Lector de código de barras AON HS-150",
    category: "Escáneres",
    type: "1D · inalámbrico",
    description: "Modelo AO-SC-1001",
    price: 38.19,
    currency: "USD",
    badge: "AON",
    image: "assets/images/products/aon-hs-150.webp",
    alt: "Lector de código de barras AON HS-150",
  },
  {
    id: "aon-hs-100",
    name: "Lector de código de barras AON HS-100",
    category: "Escáneres",
    type: "1D · USB",
    description: "Modelo AO-SC-1000",
    price: 20.79,
    currency: "USD",
    badge: "AON",
    image: "assets/images/products/aon-hs-100.png",
    alt: "Lector de código de barras AON HS-100",
  },
  {
    id: "aon-cdk34",
    name: "Caja de dinero AON CDK34",
    category: "Cajas de dinero",
    type: "3 billetes · 4 monedas",
    description: "Modelo AO-CD-1005",
    price: 22.60,
    currency: "USD",
    badge: "AON",
    image: "assets/images/products/aon-cdk34.jpeg",
    alt: "Caja de dinero AON CDK34",
  },
  {
    id: "aon-cdk58",
    name: "Caja de dinero AON CDK-58",
    category: "Cajas de dinero",
    type: "5 billetes · 8 monedas",
    description: "Modelo AO-CD-1002",
    price: null,
    currency: "NIO",
    badge: "AON",
    image: "assets/images/products/aon-cdk58.jpeg",
    alt: "Caja de dinero AON CDK-58",
  },
  {
    id: "efectivo-8-depositos",
    name: "Caja de efectivo de 8 depósitos",
    category: "Cajas de dinero",
    type: "8 depósitos",
    description: "Caja de efectivo",
    price: 2835.00,
    currency: "NIO",
    badge: "Córdobas",
    image: "assets/images/products/efectivo-8-depositos.avif",
    alt: "Caja de efectivo de 8 depósitos",
  },
  {
    id: "3nstar-cd-250",
    name: "Caja de efectivo 3nStar CD-250",
    category: "Cajas de dinero",
    type: "Caja de efectivo",
    description: "Modelo CD-250",
    price: 2205.00,
    currency: "NIO",
    badge: "3nStar",
    image: "assets/images/products/3nstar-cd-250.png",
    alt: "Caja de efectivo 3nStar CD-250",
  },
  {
    id: "nova-5-depositos",
    name: "Caja de efectivo Nova de 5 depósitos",
    category: "Cajas de dinero",
    type: "5 depósitos",
    description: "Caja de efectivo Nova",
    price: 44.10,
    currency: "USD",
    badge: "Nova",
    image: "assets/images/products/nova-5-depositos.jpeg",
    alt: "Caja de efectivo Nova de 5 depósitos",
  },
  {
    id: "pos-sc150",
    name: "Lector de código de barras POS-SC150",
    category: "Escáneres",
    type: "Lector de código de barras",
    description: "Modelo POS-SC150",
    price: 1942.50,
    currency: "NIO",
    badge: "POS",
    image: "assets/images/products/pos-sc150.png",
    alt: "Lector de código de barras POS-SC150",
  },
  {
    id: "pos-sc100",
    name: "Lector de código de barras POS-SC100",
    category: "Escáneres",
    type: "Lector de código de barras",
    description: "Modelo POS-SC100",
    price: 1732.50,
    currency: "NIO",
    badge: "POS",
    image: "assets/images/products/pos-sc100.png",
    alt: "Lector de código de barras POS-SC100",
  },
  {
    id: "pos-sc050",
    name: "Lector de código de barras POS-SC050",
    category: "Escáneres",
    type: "Lector de código de barras",
    description: "Modelo POS-SC050",
    price: 1575.00,
    currency: "NIO",
    badge: "POS",
    image: "assets/images/products/pos-sc050.png",
    alt: "Lector de código de barras POS-SC050",
  },
  {
    id: "pos-310-bt",
    name: "Lector de código de barras POS-310 BT",
    category: "Escáneres",
    type: "Lector de código de barras",
    description: "Modelo POS-310 BT",
    price: 3307.50,
    currency: "NIO",
    badge: "POS",
    image: "assets/images/products/pos-310-bt.png",
    alt: "Lector de código de barras POS-310 BT",
  },
  {
    id: "3nstar-rpi007",
    name: "Impresora térmica 3nStar POS-RPI007",
    category: "Impresoras",
    type: "Impresora térmica",
    description: "Modelo POS-RPI007",
    price: 6300.00,
    currency: "NIO",
    badge: "3nStar",
    image: "assets/images/products/3nstar-rpi007.jpg",
    alt: "Impresora térmica 3nStar POS-RPI007",
  },
  {
    id: "3nstar-ltt214",
    name: "Impresora térmica 3nStar LTT214",
    category: "Impresoras",
    type: "Impresora térmica",
    description: "Modelo LTT214",
    price: 7560.00,
    currency: "NIO",
    badge: "3nStar",
    image: "assets/images/products/3nstar-ltt214.jpeg",
    alt: "Impresora térmica 3nStar LTT214",
  },
  {
    id: "3nstar-rpt004",
    name: "Impresora térmica 3nStar POS-RPT004",
    category: "Impresoras",
    type: "Impresora térmica",
    description: "Modelo POS-RPT004",
    price: 3990.00,
    currency: "NIO",
    badge: "3nStar",
    image: "assets/images/products/3nstar-rpt004.jpeg",
    alt: "Impresora térmica 3nStar POS-RPT004",
  },
  {
    id: "3nstar-rpt008",
    name: "Impresora térmica 3nStar POS-RPT008",
    category: "Impresoras",
    type: "Impresora térmica",
    description: "Modelo POS-RPT008",
    price: 5145.00,
    currency: "NIO",
    badge: "3nStar",
    image: "assets/images/products/3nstar-rpt008.png",
    alt: "Impresora térmica 3nStar POS-RPT008",
  },
];

const productGrid = document.querySelector("#product-grid");
const resultCount = document.querySelector("#result-count");
const emptyState = document.querySelector("#empty-state");
const searchInput = document.querySelector("#search-input");
const sortSelect = document.querySelector("#sort-select");
const cartCount = document.querySelector(".cart-count");
const toast = document.querySelector("#toast");
const clearFiltersButton = document.querySelector("#clear-filters");
const filterButtons = [...document.querySelectorAll("[data-filter]")];
const categoryLinks = [...document.querySelectorAll("[data-category-link]")];

let activeCategory = "Todos";
let quoteItems = 0;
let toastTimeout;

const formatPrice = (product) => {
  if (product.price === null) return "Consultar precio";

  const isUsd = product.currency === "USD";
  const amount = new Intl.NumberFormat("es-NI", {
    minimumFractionDigits: isUsd || !Number.isInteger(product.price) ? 2 : 0,
    maximumFractionDigits: 2,
  }).format(product.price);

  return `${isUsd ? "US$" : "C$"} ${amount}`;
};

function compareByPrice(first, second, direction) {
  if (first.price === null) return second.price === null ? 0 : 1;
  if (second.price === null) return -1;
  if (first.currency !== second.currency) return first.currency === "USD" ? -1 : 1;
  return (first.price - second.price) * direction;
}

function getVisibleProducts() {
  const searchTerm = searchInput.value.trim().toLocaleLowerCase("es");
  const visibleProducts = products.filter((product) => {
    const matchesCategory = activeCategory === "Todos" || product.category === activeCategory;
    const searchableText = `${product.name} ${product.category} ${product.type} ${product.description}`;
    const matchesSearch = searchableText.toLocaleLowerCase("es").includes(searchTerm);
    return matchesCategory && matchesSearch;
  });

  switch (sortSelect.value) {
    case "price-asc":
      visibleProducts.sort((first, second) => compareByPrice(first, second, 1));
      break;
    case "price-desc":
      visibleProducts.sort((first, second) => compareByPrice(first, second, -1));
      break;
    case "name":
      visibleProducts.sort((first, second) => first.name.localeCompare(second.name, "es"));
      break;
  }

  return visibleProducts;
}

function renderProducts() {
  const visibleProducts = getVisibleProducts();
  resultCount.textContent = visibleProducts.length;
  productGrid.hidden = visibleProducts.length === 0;
  emptyState.hidden = visibleProducts.length > 0;

  productGrid.innerHTML = visibleProducts
    .map(
      (product, index) => `
        <article class="product-card" style="animation-delay: ${Math.min(index * 45, 180)}ms">
          <div class="product-card__media">
            ${product.image
              ? `<img class="product-card__image" src="${product.image}" alt="${product.alt}" loading="lazy" decoding="async" />`
              : `<div class="product-card__placeholder"><span>Imagen no disponible</span><span>${product.name}</span></div>`}
            <span class="product-card__tag">${product.badge}</span>
          </div>
          <div class="product-card__details">
            <div class="product-card__meta"><span>${product.category}</span><span>${product.type}</span></div>
            <h3 class="product-card__name">${product.name}</h3>
            <p class="product-card__description">${product.description}</p>
            <div class="product-card__footer">
              <span class="product-card__price">${formatPrice(product)}</span>
              <button class="add-button" type="button" data-add="${product.id}" aria-label="Agregar ${product.name} a la cotización">
                Agregar <span aria-hidden="true">+</span>
              </button>
            </div>
          </div>
        </article>
      `,
    )
    .join("");
}

function setCategory(category) {
  activeCategory = category;
  filterButtons.forEach((button) => {
    const isActive = button.dataset.filter === category;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
  renderProducts();
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => toast.classList.remove("is-visible"), 2400);
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => setCategory(button.dataset.filter));
});

categoryLinks.forEach((link) => {
  link.addEventListener("click", () => setCategory(link.dataset.categoryLink));
});

searchInput.addEventListener("input", renderProducts);
sortSelect.addEventListener("change", renderProducts);

productGrid.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add]");
  if (!addButton) return;

  const product = products.find((item) => item.id === addButton.dataset.add);
  if (!product) return;

  quoteItems += 1;
  cartCount.textContent = quoteItems;
  showToast(`${product.name} agregado a tu cotización.`);
});

document.querySelector(".cart-button").addEventListener("click", () => {
  showToast(quoteItems ? `Tienes ${quoteItems} ${quoteItems === 1 ? "equipo" : "equipos"} en tu cotización.` : "Tu cotización está vacía por ahora.");
});

clearFiltersButton.addEventListener("click", () => {
  searchInput.value = "";
  sortSelect.value = "featured";
  setCategory("Todos");
});

renderProducts();