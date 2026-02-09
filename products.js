/*********************************
 * DEFAULT PRODUCTS (ALWAYS LOAD)
 *********************************/
const defaultProducts = [
  { name: "Spiderman Keychain", price: 299, img: "images/spiderman.jpg" },
  { name: "Reversible Doll", price: 999, img: "images/bunny.jpg" },
  { name: "Spiderman Beanie", price: 345, img: "images/Spiderman Beanie.jpg" },
  { name: "Cherry Car Hangings", price: 199, img: "images/cherry.jpg" },
  { name: "Tulip Flower Pot", price: 399, img: "images/Tulip Flower Pot.jpg" },
  { name: "Bow Mesh Bag", price: 599, img: "images/Bow Mesh Bag.jpg" },
  { name: "Panda Keychain", price: 299, img: "images/Panda Keychain.jpg" },
  { name: "Sunflower", price: 299, img: "images/sunflower.jpg" },
  { name: "Luffy", price: 345, img: "images/Luffy.jpg" }
];

/*********************************
 * ADMIN PRODUCTS
 *********************************/
const adminProducts =
  JSON.parse(localStorage.getItem("adminProducts")) || [];

/*********************************
 * MERGE PRODUCTS
 *********************************/
const products = [...defaultProducts, ...adminProducts];

/*********************************
 * ELEMENTS
 *********************************/
const container = document.getElementById("products");
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const miniCart = document.getElementById("miniCart");

/*********************************
 * CART
 *********************************/
let cart = JSON.parse(localStorage.getItem("cart")) || [];
cartCount.innerText = cart.length;

/*********************************
 * RENDER PRODUCTS (OLD UI)
 *********************************/
function renderProducts() {
  container.innerHTML = "";

  products.forEach(p => {
    container.innerHTML += `
      <div class="card">
        <img src="${p.img}" onclick="openModal('${p.img}')">
        <h3>${p.name}</h3>
        <p class="price">₹${p.price}</p>
        <div class="btns">
          <button class="add" onclick="addToCart('${p.name}', ${p.price})">
            Add to Cart
          </button>
          <button class="buy" onclick="buyNow('${p.name}', ${p.price})">
            Buy
          </button>
        </div>
      </div>
    `;
  });
}

/*********************************
 * CART FUNCTIONS
 *********************************/
function addToCart(name, price) {
  cart.push({ name, price });
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

function removeItem(i) {
  cart.splice(i, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

function renderCart() {
  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((item, i) => {
    total += item.price;
    cartItems.innerHTML += `
      <div class="cart-item">
        ${item.name} - ₹${item.price}
        <button onclick="removeItem(${i})">✖</button>
      </div>
    `;
  });

  cartTotal.innerText = total;
  cartCount.innerText = cart.length;
}

/*********************************
 * MINI CART
 *********************************/
function toggleCart() {
  miniCart.classList.toggle("show");
  renderCart();
}

/*********************************
 * CHECKOUT
 *********************************/
function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty 🛒");
    return;
  }

  let message =
    "Hello 👋%0A%0A" +
    "I would like to place an order with the following items:%0A%0A";

  let total = 0;

  cart.forEach((item, index) => {
    message += `${index + 1}. ${item.name} - ₹${item.price}%0A`;
    total += item.price;
  });

  message +=
    `%0A💰 Total Amount: ₹${total}%0A%0A` +
    "Please let me know the availability.%0A%0AThank you.";

  const whatsappURL = `https://wa.me/${918590033956}?text=${message}`;

  window.open(whatsappURL, "_blank");
}

/*********************************
 * IMAGE MODAL
 *********************************/
function openModal(src) {
  document.getElementById("imgModal").style.display = "flex";
  document.getElementById("modalImg").src = src;
}
function closeModal() {
  document.getElementById("imgModal").style.display = "none";
}

/*********************************
 * DARK MODE (RESTORED)
 *********************************/
function toggleDark() {
  document.body.classList.toggle("dark");
}

/*********************************
 * INIT
 *********************************/
renderProducts();
renderCart();

function buyNow(name, price, img) {
  const phoneNumber = "918590033956"; // 👈 your WhatsApp number (with country code)

  const message =
    `Hello,%0A%0A` +
    `I’m interested in purchasing the following product:%0A%0A` +
    `• Product: ${name}%0A` +
    `• Price: ₹${price}%0A` +
    `Could you please confirm availability?%0A%0A` +
    `Thank you.`;

  const whatsappURL = `https://wa.me/${phoneNumber}?text=${message}`;

  window.open(whatsappURL, "_blank");
}
