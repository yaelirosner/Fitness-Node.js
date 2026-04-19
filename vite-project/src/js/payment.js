import axios from "axios";

let user = { points: 0 };
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
let remainingToPay = cartTotal;

// שליפת פרטי המשתמש
async function getUserInfo() {
  try {
    const token = localStorage.getItem("token");
    if (!token) return;

    const userRes = await axios.get("http://localhost:3000/user/me", {
      headers: { Authorization: `Bearer ${token}` }
    });

    user._id = userRes.data._id;
    user.points = userRes.data.points;

    document.getElementById("user-points").textContent = user.points;
    document.getElementById("total-price").textContent = cartTotal;
  } catch (err) {
    console.error("שגיאה בשליפת משתמש:", err);
  }
}

getUserInfo();

// מימוש נקודות
document.getElementById("apply-points").addEventListener("click", async () => {
  const token = localStorage.getItem("token");
  const inputPoints = parseInt(
    document.getElementById("points-to-use").value
  );

  if (isNaN(inputPoints) || inputPoints < 0) return;

  if (inputPoints > user.points) {
    document.getElementById("points-error").style.display = "block";
    return;
  } else {
    document.getElementById("points-error").style.display = "none";
  }

  const usedPointsValue = inputPoints; // כל נקודה = ₪1
  remainingToPay = cartTotal - usedPointsValue;
  if (remainingToPay < 0) remainingToPay = 0;

  // עדכון נקודות בשרת
  try {
    await axios.patch(
      `http://localhost:3000/user/use-points/${user._id}`,
      { pointsToUse: inputPoints },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    user.points -= inputPoints;
    document.getElementById("user-points").textContent = user.points;
  } catch (err) {
    console.error("שגיאה בעדכון נקודות:", err);
  }

  document.getElementById("total-price").textContent = remainingToPay;

  if (remainingToPay === 0) {
    document.getElementById("credit-card-section").style.display = "none";
    alert("התשלום בוצע בהצלחה באמצעות נקודות בלבד!");
    saveOrder();
  } else {
    document.getElementById("credit-card-section").style.display = "block";
    alert(`נותר לשלם באשראי: ₪${remainingToPay}`);
  }
});

// שליחת טופס אשראי
document.getElementById("payment-form").addEventListener("submit", async e => {
  e.preventDefault();

  if (remainingToPay > 0) {
    alert("התשלום הושלם: ₪" + remainingToPay);
    await saveOrder();
  }
});

// ✅ שמירת ההזמנה במסד
async function saveOrder() {
  const token = localStorage.getItem("token");
  try {
    const orderData = {
      products: cart.map(item => ({
        nameproduct: item.nameG,
        amount: item.quantity,
        price: item.price
      })),
      price: cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      ),
      date: new Date()
    };

    const res = await axios.post(
      "http://localhost:3000/order/NewOrder",
      orderData,
      { headers: { Authorization: `Bearer ${token}` } }
    );

    console.log("📦 ההזמנה נשמרה:", res.data);
    alert("ההזמנה נשמרה בהצלחה!");
    localStorage.removeItem("cart"); // מנקה את העגלה
  } catch (err) {
    console.error("שגיאה בשמירת ההזמנה:", err);
    alert("שגיאה בשמירת ההזמנה!");
  }
}
