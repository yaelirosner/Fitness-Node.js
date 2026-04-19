import axios from 'axios';

let user = {
  name: "אורח",
  points: 0,
  _id: null
};

// שליפת מידע על המשתמש
async function getUserInfo() {
  const token = localStorage.getItem('token');
  if (!token) {
    document.getElementById("user-name").textContent = user.name;
    document.getElementById("user-points").textContent = user.points;
    return;
  }
  try {
    const userRes = await axios.get("http://localhost:3000/user/me", {
      headers: { Authorization: `Bearer ${token}` }
    });
    user.name = userRes.data.name;
    user.points = userRes.data.points;
    user._id = userRes.data._id;
    document.getElementById("user-name").textContent = user.name;
    document.getElementById("user-points").textContent = user.points;
  } catch {
    document.getElementById("user-name").textContent = "אורח";
    document.getElementById("user-points").textContent = 0;
  }
}
getUserInfo();

let cart = [];
let allGifts = [];

// רנדר מתנות
function renderGifts(gifts) {
  const container = document.getElementById("gift-container");
  container.innerHTML = "";
  gifts.forEach((gift) => {
    const card = document.createElement("div");
    card.className = "gift-card";
    card.innerHTML = `
      <img src="http://localhost:3000/pictures/${gift.picture}" alt="${gift.nameG}">
      <h3>${gift.nameG}</h3>
      <p>מחיר: ₪${gift.price}</p>
      <p>מס' נקודות: ${gift.points}</p>
      <div class="controls">
        <button class="minus">-</button>
        <span class="quantity">1</span>
        <button class="plus">+</button>
      </div>
      <button class="buy-btn">הוסף לסל</button>
    `;
    const qtySpan = card.querySelector(".quantity");
    card.querySelector(".plus").addEventListener("click", () => {
      qtySpan.textContent = parseInt(qtySpan.textContent) + 1;
    });
    card.querySelector(".minus").addEventListener("click", () => {
      if (parseInt(qtySpan.textContent) > 1) {
        qtySpan.textContent = parseInt(qtySpan.textContent) - 1;
      }
    });
    card.querySelector(".buy-btn").addEventListener("click", () => {
      const quantity = parseInt(qtySpan.textContent);
      addToCart(gift, quantity);
    });
    container.appendChild(card);
  });
}

// טעינת מתנות מהשרת
async function loadGifts() {
  try {
    const res = await fetch("http://localhost:3000/gift/getgifts");
    allGifts = await res.json();
    renderGifts(allGifts);
  } catch (error) {
    console.error("שגיאה בטעינת מתנות:", error);
  }
}

// הוספה לעגלה
function addToCart(gift, quantity) {
  const cartItem = { ...gift, quantity };
  cart.push(cartItem);
  updateCart();
}

// עדכון עגלה
function updateCart() {
  const cartItems = document.getElementById("cart-items");
  const totalPriceElem = document.getElementById("total-price");
  cartItems.innerHTML = "";
  let totalPrice = 0;
  cart.forEach((item, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${item.nameG} - ${item.quantity} x ₪${item.price}
      <button class="remove-btn">הסר</button>
    `;
    li.querySelector(".remove-btn").addEventListener("click", () => {
      cart.splice(index, 1);
      updateCart();
    });
    cartItems.appendChild(li);
    totalPrice += item.price * item.quantity;
  });
  totalPriceElem.textContent = `סה"כ: ₪${totalPrice}`;
  document.getElementById("checkout-btn").onclick = () => {
    if (cart.length > 0) {
      localStorage.setItem("cart", JSON.stringify(cart));
      localStorage.setItem("cartTotal", totalPrice);
      window.location.href = "../html/payment.html";
    } else {
      alert("העגלה שלך ריקה.");
    }
  };
}

// חיפוש בשם
document.getElementById("search-input").addEventListener("input", (e) => {
  const searchValue = e.target.value.toLowerCase();
  const filtered = allGifts.filter(g =>
    g.nameG.toLowerCase().includes(searchValue)
  );
  renderGifts(filtered);
});

// מיון לפי מחיר
document.getElementById("sort-select").addEventListener("change", (e) => {
  let sorted = [...allGifts];
  if (e.target.value === "low-to-high") {
    sorted.sort((a, b) => a.price - b.price);
  } else if (e.target.value === "high-to-low") {
    sorted.sort((a, b) => b.price - a.price);
  }
  renderGifts(sorted);
});

// סינון לפי טווח מחיר
document.getElementById("filter-btn").addEventListener("click", () => {
  const min = parseFloat(document.getElementById("min-price").value) || 0;
  const max = parseFloat(document.getElementById("max-price").value) || Infinity;
  const filtered = allGifts.filter(g => g.price >= min && g.price <= max);
  renderGifts(filtered);
});

loadGifts();
