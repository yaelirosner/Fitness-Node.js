import axios from 'axios';

const form = document.getElementById("registerForm");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  // שליפת הנתונים מהטופס
  const name = form.querySelector('input[placeholder="שם מלא"]').value;
  const mail = form.querySelector('input[placeholder="מייל"]').value;
  const password = form.querySelector('input[placeholder^="סיסמה"]').value; // שליפת סיסמה
  const city = form.querySelector('input[placeholder="עיר"]').value;
  const street = form.querySelector('input[placeholder="רחוב"]').value;
  const cat_age = form.querySelector("select").value;
  const height = form.querySelector('input[placeholder="גובה (ס״מ)"]').value;
  const weight = form.querySelector('input[placeholder="משקל (ק״ג)"]').value;

  // ולידציה בסיסית לסיסמה
  if (!password || password.length < 8) {
    alert("הסיסמה חייבת להיות לפחות 8 תווים");
    return;
  }

  const body = {
    name,
    mail,
    password,
    adress: { city, street },
    weight: Number(weight),
    height: Number(height),
    role: "user",
    cat_age: mapCatAge(cat_age),
  };

  try {
    const url = "http://localhost:3000/user/register";
    const { data } = await axios.post(url, body);
    alert("נרשמת בהצלחה ✅");
    console.log(data);

    // שמירת הטוקן בלוקאל סטורג'
    localStorage.setItem("token", data.token);

    // הפנייה לעמוד הבית
    window.location.href = "/index.html";
  } catch (err) {
    console.error(err.response?.data || err.message);
    alert("שגיאה בהרשמה ❌");
  }
});

// פונקציה שמתרגמת את הבחירה בטופס לערכים שהשרת דורש
function mapCatAge(label) {
  switch (label) {
    case "צעיר":
      return "younger";
    case "מבוגר":
      return "adult";
    case "גיל הזהב":
      return "oldest";
    default:
      return "adult";
  }
}
