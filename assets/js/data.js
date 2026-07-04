/* ===================== AgriMarket — Données mockées ===================== */

const STORAGE_KEYS = {
  CART: "agrimarket_cart",
  ORDERS: "agrimarket_orders",
  CHAT: "agrimarket_chat_step",
  CUSTOM_PRODUCTS: "agrimarket_custom_products",
};

const CATEGORIES = ["Tous", "Légumes", "Fruits", "Céréales"];

const VENDOR = {
  id: "v1",
  name: "Ferme de la Plaine",
  region: "Koulikoro",
  rating: 4.8,
  reviews: 32,
  clients: 32,
  revenue: 250000,
  ordersCount: 48,
  newClients: 32,
};

const PRODUCTS = [
  {
    id: "p1",
    name: "Tomate fraîche",
    category: "Légumes",
    price: 1000,
    unit: "kg",
    stock: true,
    rating: 4.8,
    reviews: 32,
    image: "🍅",
    description:
      "Tomate fraîche et naturelle, cultivée sans produits chimiques. Idéale pour vos sauces et salades.",
    vendor: VENDOR,
  },
  {
    id: "p2",
    name: "Oignon rouge",
    category: "Légumes",
    price: 800,
    unit: "kg",
    stock: true,
    rating: 4.6,
    reviews: 21,
    image: "🧅",
    description:
      "Oignon rouge cultivé localement, parfait pour relever le goût de tous vos plats.",
    vendor: VENDOR,
  },
  {
    id: "p3",
    name: "Carotte",
    category: "Légumes",
    price: 700,
    unit: "kg",
    stock: true,
    rating: 4.7,
    reviews: 18,
    image: "🥕",
    description: "Carotte croquante et sucrée, riche en vitamines.",
    vendor: VENDOR,
  },
  {
    id: "p4",
    name: "Chou vert",
    category: "Légumes",
    price: 600,
    unit: "pièce",
    stock: true,
    rating: 4.5,
    reviews: 12,
    image: "🥬",
    description: "Chou vert frais, récolté du jour.",
    vendor: VENDOR,
  },
  {
    id: "p5",
    name: "Mangue",
    category: "Fruits",
    price: 1200,
    unit: "kg",
    stock: true,
    rating: 4.9,
    reviews: 40,
    image: "🥭",
    description: "Mangue juteuse et sucrée, cueillie à maturité.",
    vendor: VENDOR,
  },
  {
    id: "p6",
    name: "Banane",
    category: "Fruits",
    price: 500,
    unit: "kg",
    stock: true,
    rating: 4.4,
    reviews: 15,
    image: "🍌",
    description: "Banane douce et énergétique.",
    vendor: VENDOR,
  },
  {
    id: "p7",
    name: "Riz local",
    category: "Céréales",
    price: 450,
    unit: "kg",
    stock: true,
    rating: 4.6,
    reviews: 27,
    image: "🌾",
    description: "Riz local de qualité, cultivé dans la région de Koulikoro.",
    vendor: VENDOR,
  },
  {
    id: "p8",
    name: "Mil",
    category: "Céréales",
    price: 400,
    unit: "kg",
    stock: false,
    rating: 4.3,
    reviews: 9,
    image: "🌿",
    description: "Mil traditionnel, idéal pour le tô et la bouillie.",
    vendor: VENDOR,
  },
];

const DEFAULT_ORDERS = [
  {
    id: "CMD-2024-0156",
    date: "2024-05-15T10:45:00",
    status: "En préparation",
    total: 4000,
    items: [
      { id: "p1", name: "Tomate fraîche", qty: 2, unit: "kg", price: 1000 },
      { id: "p2", name: "Oignon rouge", qty: 1, unit: "kg", price: 800 },
      { id: "p3", name: "Carotte", qty: 1, unit: "kg", price: 700 },
    ],
    deliveryFee: 500,
    address: "Bamako, Quartier Magnambougou, Rue 123, Porte 45",
    payment: "Paiement à la livraison",
    steps: [
      { label: "Commande reçue", date: "15/05/2024 à 10:45", done: true },
      { label: "Confirmée par le vendeur", date: "15/05/2024 à 11:20", done: true },
      { label: "En préparation", date: "15/05/2024 à 14:00", done: true, current: true },
      { label: "En livraison", date: "En attente", done: false },
      { label: "Livrée", date: "En attente", done: false },
    ],
  },
  {
    id: "CMD-2024-0142",
    date: "2024-05-10T09:00:00",
    status: "Livrée",
    total: 3800,
    items: [
      { id: "p5", name: "Mangue", qty: 2, unit: "kg", price: 1200 },
      { id: "p6", name: "Banane", qty: 2, unit: "kg", price: 500 },
      { id: "p1", name: "Tomate fraîche", qty: 0.4, unit: "kg", price: 1000 },
    ],
    deliveryFee: 500,
    address: "Bamako, Quartier Magnambougou, Rue 123, Porte 45",
    payment: "Mobile Money",
    steps: [
      { label: "Commande reçue", date: "10/05/2024 à 09:00", done: true },
      { label: "Confirmée par le vendeur", date: "10/05/2024 à 09:30", done: true },
      { label: "En préparation", date: "10/05/2024 à 11:00", done: true },
      { label: "En livraison", date: "10/05/2024 à 14:00", done: true },
      { label: "Livrée", date: "10/05/2024 à 16:30", done: true, current: true },
    ],
  },
  {
    id: "CMD-2024-0128",
    date: "2024-05-02T08:00:00",
    status: "Livrée",
    total: 2500,
    items: [{ id: "p7", name: "Riz local", qty: 5, unit: "kg", price: 450 }],
    deliveryFee: 250,
    address: "Bamako, Quartier Magnambougou, Rue 123, Porte 45",
    payment: "Virement bancaire",
    steps: [
      { label: "Commande reçue", date: "02/05/2024 à 08:00", done: true },
      { label: "Confirmée par le vendeur", date: "02/05/2024 à 08:30", done: true },
      { label: "En préparation", date: "02/05/2024 à 10:00", done: true },
      { label: "En livraison", date: "02/05/2024 à 12:00", done: true },
      { label: "Livrée", date: "02/05/2024 à 15:00", done: true, current: true },
    ],
  },
  {
    id: "CMD-2024-0105",
    date: "2024-04-25T08:00:00",
    status: "Annulée",
    total: 5000,
    items: [{ id: "p5", name: "Mangue", qty: 4, unit: "kg", price: 1200 }],
    deliveryFee: 200,
    address: "Bamako, Quartier Magnambougou, Rue 123, Porte 45",
    payment: "Paiement à la livraison",
    steps: [
      { label: "Commande reçue", date: "25/04/2024 à 08:00", done: true },
      { label: "Annulée", date: "25/04/2024 à 09:00", done: true, current: true, cancelled: true },
    ],
  },
];

const SALES_EVOLUTION = [
  { label: "01/05", value: 40000 },
  { label: "08/05", value: 65000 },
  { label: "15/05", value: 55000 },
  { label: "22/05", value: 90000 },
  { label: "29/05", value: 150000 },
];

/* ---------------------- Helpers de persistance ---------------------- */

function formatFCFA(n) {
  return new Intl.NumberFormat("fr-FR").format(n) + " FCFA";
}

function getCustomProducts() {
  const raw = localStorage.getItem(STORAGE_KEYS.CUSTOM_PRODUCTS);
  return raw ? JSON.parse(raw) : [];
}

function getAllProducts() {
  return [...PRODUCTS, ...getCustomProducts()];
}

function getProductById(id) {
  return getAllProducts().find((p) => p.id === id);
}

function addCustomProduct(product) {
  const customProducts = getCustomProducts();
  const newProduct = { ...product, id: `c${Date.now()}` };
  customProducts.push(newProduct);
  localStorage.setItem(STORAGE_KEYS.CUSTOM_PRODUCTS, JSON.stringify(customProducts));
  return newProduct;
}

function getCart() {
  const raw = localStorage.getItem(STORAGE_KEYS.CART);
  return raw ? JSON.parse(raw) : [];
}

function saveCart(cart) {
  localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(productId, qty = 1) {
  const cart = getCart();
  const existing = cart.find((i) => i.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: productId, qty });
  }
  saveCart(cart);
}

function updateCartQty(productId, qty) {
  let cart = getCart();
  if (qty <= 0) {
    cart = cart.filter((i) => i.id !== productId);
  } else {
    const item = cart.find((i) => i.id === productId);
    if (item) item.qty = qty;
  }
  saveCart(cart);
}

function removeFromCart(productId) {
  const cart = getCart().filter((i) => i.id !== productId);
  saveCart(cart);
}

function clearCart() {
  saveCart([]);
}

function cartCount() {
  return getCart().reduce((sum, i) => sum + i.qty, 0);
}

function cartSubtotal() {
  return getCart().reduce((sum, i) => {
    const p = getProductById(i.id);
    return p ? sum + p.price * i.qty : sum;
  }, 0);
}

function updateCartBadge() {
  document.querySelectorAll("[data-cart-badge]").forEach((el) => {
    const count = cartCount();
    el.textContent = count;
    el.classList.toggle("hidden", count === 0);
  });
}

function getOrders() {
  const raw = localStorage.getItem(STORAGE_KEYS.ORDERS);
  if (raw) return JSON.parse(raw);
  localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(DEFAULT_ORDERS));
  return DEFAULT_ORDERS;
}

function saveOrders(orders) {
  localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
}

function getOrderById(id) {
  return getOrders().find((o) => o.id === id);
}

function createOrderFromCart({ address, payment }) {
  const cart = getCart();
  const items = cart.map((i) => {
    const p = getProductById(i.id);
    return { id: p.id, name: p.name, qty: i.qty, unit: p.unit, price: p.price };
  });
  const subtotal = cartSubtotal();
  const deliveryFee = subtotal > 0 ? 500 : 0;
  const orders = getOrders();
  const nextNum = 200 + orders.length;
  const now = new Date();
  const order = {
    id: `CMD-2024-0${nextNum}`,
    date: now.toISOString(),
    status: "En préparation",
    total: subtotal + deliveryFee,
    items,
    deliveryFee,
    address,
    payment,
    steps: [
      { label: "Commande reçue", date: formatDateFr(now), done: true, current: true },
      { label: "Confirmée par le vendeur", date: "En attente", done: false },
      { label: "En préparation", date: "En attente", done: false },
      { label: "En livraison", date: "En attente", done: false },
      { label: "Livrée", date: "En attente", done: false },
    ],
  };
  orders.unshift(order);
  saveOrders(orders);
  clearCart();
  return order;
}

function formatDateFr(date) {
  const d = String(date.getDate()).padStart(2, "0");
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const y = date.getFullYear();
  const h = String(date.getHours()).padStart(2, "0");
  const min = String(date.getMinutes()).padStart(2, "0");
  return `${d}/${m}/${y} à ${h}:${min}`;
}

function statusBadgeClass(status) {
  switch (status) {
    case "Livrée":
      return "bg-green-100 text-green-700";
    case "En préparation":
    case "En livraison":
      return "bg-amber-100 text-amber-700";
    case "Annulée":
      return "bg-red-100 text-red-700";
    default:
      return "bg-gray-100 text-gray-700";
  }
}

document.addEventListener("DOMContentLoaded", updateCartBadge);
