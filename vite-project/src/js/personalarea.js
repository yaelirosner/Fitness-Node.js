import axios from 'axios';

document.addEventListener("DOMContentLoaded", async () => {
  const pointsDisplay = document.getElementById("pointsDisplay");
  const token = localStorage.getItem("token");

  if (!token) {
    window.location.href = "/index.html";
    return;
  }

  try {
    const userRes = await axios.get("http://localhost:3000/user/me", {
      headers: { Authorization: `Bearer ${token}` }
    });

    const userPoints = userRes.data.points || 0;

    // 🔹 אנימציה לעלייה במספר
    animatePoints(pointsDisplay, userPoints);

    // 🔹 אפקט קונפטי
    launchConfetti();

  } catch (error) {
    console.error("Error fetching user data:", error);
    pointsDisplay.textContent = "שגיאה בטעינת הניקוד.";
  }
});

// פונקציה לאנימציה של המספר
function animatePoints(element, target) {
  let current = 0;
  const increment = target / 100;
  const interval = setInterval(() => {
    current += increment;
    if (current >= target) {
      current = target;
      clearInterval(interval);
    }
    element.textContent = Math.floor(current);
  }, 20);
}

// פונקציית קונפטי
function launchConfetti() {
  confetti({
    particleCount: 200,
    spread: 100,
    origin: { y: 0.6 }
  });
}
