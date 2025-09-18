// ===============================
// Tabs (Login / Register)
// ===============================
const loginTab = document.getElementById("login-tab");
const registerTab = document.getElementById("register-tab");
const loginForm = document.getElementById("login-form");
const registerForm = document.getElementById("register-form");

if (loginTab && registerTab && loginForm && registerForm) {
  // Show login tab
  loginTab.addEventListener("click", () => {
    registerForm.classList.remove("active");
    setTimeout(() => {
      registerForm.style.display = "none";
      loginForm.style.display = "block";
      setTimeout(() => loginForm.classList.add("active"), 50);
    }, 200);
  });


  registerTab.addEventListener("click", () => {
    loginForm.classList.remove("active");
    setTimeout(() => {
      loginForm.style.display = "none";
      registerForm.style.display = "block";
      setTimeout(() => registerForm.classList.add("active"), 50);
    }, 200);
  });


  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = loginForm.querySelector("input[type='email']").value;
    const password = loginForm.querySelector("input[type='password']").value;
    if (email && password) {
      localStorage.setItem("loggedInUser", email);
      window.location.href = "index.html";
    }
  });

 
  registerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = registerForm.querySelector("input[type='text']").value;
    const email = registerForm.querySelector("input[type='email']").value;
    const password = registerForm.querySelector("input[type='password']").value;
    if (name && email && password) {
      localStorage.setItem("loggedInUser", email);
      window.location.href = "index.html";
    }
  });
}



// ===============================
// Homepage Image Slider
// ===============================
const images = [
  "img/rolex1.png",
  "img/rolex1a.png",
  "img/rolex1b.png",
  "img/rolex1c.png"
];




let currentIndex = 0;

function changeImage(src) {
  document.getElementById("mainImage").src = src;
  currentIndex = images.indexOf(src);
}

function prevImage() {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  document.getElementById("mainImage").src = images[currentIndex];
}

function nextImage() {
  currentIndex = (currentIndex + 1) % images.length;
  document.getElementById("mainImage").src = images[currentIndex];
}


function addProductToCart() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  const product = {
    name: "Rolex Datejust 36 Blue Stick Motif Dial 126234 2022",
    id: "#A1790",
    price: "₱729,000.00",
    img: "img/rolex1.png",
    qty: 1
  };

  
  const existing = cart.find(item => item.id === product.id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push(product);
  }

  localStorage.setItem("cart", JSON.stringify(cart));


  window.location.href = "product.html";
}




// ===============================
// Product Data
// ===============================
const products = [
  {
    name: "Rolex Datejust 36 Blue Stick Motif Dial 126234 2022",
    id: "#A1790",
    price: "₱729,000.00",
    img: "img/rolex1.png",
    available: "In Stock",
    year: "2022",
    case: "36mm",
    ref: "126234",
    glass: "Sapphire Crystal Glass",
    incl: "Complete Set w/ Original Papers"
  },
  {
    name: "Rolex Datejust 36 Wimbledon (Bnew) 36mm 126334 2025",
    id: "#A3026",
    price: "₱809,000.00",
    img: "img/rolex2.png",
    available: "In Stock",
    year: "2025",
    case: "36mm",
    ref: "126334",
    glass: "Sapphire Crystal Glass",
    incl: "Complete Set w/ Original Papers"
  },
  {
    name: "Rolex Datejust 41 Iced Out Arabic 41mm 126300 2021",
    id: "#A3096",
    price: "₱1,060,000.00",
    img: "img/rolex3.png",
    available: "In Stock",
    year: "2021",
    case: "41mm",
    ref: "126300",
    glass: "Sapphire Crystal Glass",
    incl: "Complete Set w/ Original Papers"
  },
  {
    name: "Rolex Deep Sea - Sea Dweller 44 James Cameron 44mm 136660 2024",
    id: "#A3339",
    price: "₱949,000.00",
    img: "img/rolex4.png",
    available: "In Stock",
    year: "2024",
    case: "44mm",
    ref: "136660",
    glass: "Sapphire Crystal Glass",
    incl: "Complete Set w/ Original Papers"
  },
  {
    name: "Rolex Datejust 36 Full Yellow Gold Black with Diamonds 36mm",
    id: "#A3069",
    price: "₱1,549,000.00",
    img: "img/rolex5.png",
    available: "In Stock",
    year: "2023",
    case: "36mm",
    ref: "116238 ",
    glass: "Sapphire Crystal Glass",
    incl: "Box & Papers"
  },
  {
    name: "Rolex Daytona 40 Rose Gold Rainbow 40mm 116505 2019",
    id: "#A3221",
    price: "₱3,098,000.00",
    img: "img/rolex6.png",
    available: "In Stock",
    year: "2019",
    case: "40mm",
    ref: "116505",
    glass: "Sapphire Crystal Glass",
    incl: "Complete Set w/ Original Papers"
  },
  {
    name: "Rolex Daytona 40 Congo 40mm 116500LN 2020",
    id: "#A2989 / H189517", 
    price: "₱1,419,000.00",
    img: "img/rolex7.png",
    available: "In Stock",
    year: "2020",
    case: "40mm",
    ref: "116500LN",
    glass: "Sapphire Crystal Glass",
    incl: "Complete Set w/ Original Papers"
  },
  {
    name: "Rolex Daytona 40 Yellow Gold White Dial 40mm 116518LN 2017",
    id: "#A2054",
    price: "₱2,560,000.00",
    img: "img/rolex8.png",
    available: "In Stock",
    year: "2017",
    case: "40mm",
    ref: "116518LN",
    glass: "Sapphire Crystal Glass",
    incl: "Complete Set w/ Original Papers"
  }
];

// ===============================
// Product Functions
// ===============================
function openProduct(index) {
  const p = products[index];
  document.getElementById("modalName").textContent = p.name;
  document.getElementById("modalID").textContent = p.id;
  document.getElementById("modalPrice").textContent = p.price;
  document.getElementById("modalImage").src = p.img;
  document.getElementById("modalAvailable").textContent = p.available;
  document.getElementById("modalYear").textContent = p.year;
  document.getElementById("modalCase").textContent = p.case;
  document.getElementById("modalRef").textContent = p.ref;
  document.getElementById("modalGlass").textContent = p.glass;
  document.getElementById("modalIncl").textContent = p.incl;
  document.getElementById("productModal").classList.remove("hidden");
}

function closeModal() {
  document.getElementById("productModal").classList.add("hidden");
}

// ===============================
// Add to Cart Function
// ===============================
function addToCart(index) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const product = products[index];

  
  const existing = cart.find(item => item.id === product.id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  
  alert(`${product.name} has been added to your cart!`);
}


document.getElementById("addToCartBtn")?.addEventListener("click", () => {
  const modalName = document.getElementById("modalName").textContent;
  const index = products.findIndex(p => p.name === modalName);
  if (index > -1) addToCart(index);

});


function renderCart() {
  const container = document.getElementById("cartContainer");
  if (!container) return;

  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  if (cart.length === 0) {
    container.innerHTML = `
      <p class="text-gray-600 text-center">Your cart is empty. Start shopping from our 
        <a href="product.html" class="text-[#0A1A2F] font-semibold hover:underline">products</a>.
      </p>`;
    document.getElementById("cartTotal").textContent = "₱0.00";
    return;
  }

  let total = 0;
    container.innerHTML = cart.map((item, i) => {
    const priceNum = parseFloat(item.price.replace(/[₱,]/g, ""));
    const subtotal = priceNum * item.qty;
    total += subtotal;

    return `
      <div class="flex items-center justify-between border-b py-4">
        <div class="flex items-center space-x-4">
          <img src="${item.img}" class="-20 h-20 object-cover rounded-lg">
          <div>
            <h4 class="font-bold">${item.name}</h4>
            <p class="text-sm text-gray-500">${item.id}</p>
            <p class="text-[#0A1A2F] font-semibold">₱${priceNum.toLocaleString(undefined, {minimumFractionDigits: 2})}</p>
            
            <!-- Qty Controls -->
            <div class="flex items-center space-x-2 mt-2">
              <button onclick="decreaseQty(${i})" class="bg-gray-200 px-2 rounded hover:bg-gray-300">-</button>
              <span class="px-3">${item.qty}</span>
              <button onclick="increaseQty(${i})" class="bg-gray-200 px-2 rounded hover:bg-gray-300">+</button>
            </div>

            <!-- Subtotal -->
            <p class="text-sm text-gray-600 mt-1">Subtotal: ₱${subtotal.toLocaleString(undefined, {minimumFractionDigits: 2})}</p>
          </div>
        </div>
        <button onclick="removeFromCart(${i})" class="text-red-500 hover:underline">Remove</button>
      </div>
    `;
  }).join("");


  document.getElementById("cartTotal").textContent = 
    "₱" + total.toLocaleString(undefined, {minimumFractionDigits: 2});
}


function increaseQty(index) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart[index].qty += 1;
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}


function decreaseQty(index) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  if (cart[index].qty > 1) {
    cart[index].qty -= 1;
  } else {
    
    cart.splice(index, 1);
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}





function removeFromCart(index) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

// ===============================
// Checkout
// ===============================
function checkout() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  if (cart.length === 0) {
    alert("Your cart is empty.");
    return;
  }

  let total = 0;
  let summary = "You purchased:\n";
  cart.forEach(item => {
    const priceNum = parseFloat(item.price.replace(/[₱,]/g, ""));
    total += priceNum * item.qty;
    summary += `- ${item.name} (x${item.qty})\n`;
  });

  const deliveryDays = Math.floor(Math.random() * 5) + 3; // 3–7 days
  summary += `\nTotal: ₱${total.toLocaleString(undefined, {minimumFractionDigits: 2})}\nEstimated Delivery: ${deliveryDays} days`;

  alert(summary);

  
  localStorage.removeItem("cart");
  renderCart();
}


renderCart();
