import axios from "axios";
import '../css/login.css';

document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");

  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const mail = loginForm.querySelector('input[type="text"]').value;
    const password = loginForm.querySelector('input[type="password"]').value;

    try {
      const { data } = await axios.post("http://localhost:3000/user/login", {
        mail,
        password,
      });

      alert("התחברת בהצלחה!");
      console.log("server response:", data);

      localStorage.setItem("token", data.token);


      // נבדוק לפי מה שהשרת מחזיר
      if (data.role === "admin") {

        window.location.href = "./src/html/Maneger.html";        
      } 
      else {
        window.location.href = "./src/html/task.html";
      }

    } catch (error) {
      alert("שגיאה בהתחברות: " + error.response?.data?.msg || error.message);
    }
  });
});
