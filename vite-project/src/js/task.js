import axios from "axios";

document.addEventListener("DOMContentLoaded", async () => {
  const taskList = document.getElementById("taskList");
  const token = localStorage.getItem("token");

  if (!token) {
    alert("נא להתחבר כדי לצפות במשימות.");
    window.location.href = "/index.html";
    return;
  }

  try {
    // משיכת פרטי המשתמש מהשרת באמצעות הטוקן
    const userRes = await axios.get("http://localhost:3000/user/me", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const userAgeCategory = userRes.data.cat_age;
    const userId = userRes.data._id;

    console.log("User ID:", userId);
    console.log("User age category:", userAgeCategory);

    // משיכת משימות לפי קטגוריית גיל
    const tasksRes = await axios.get(
      `http://localhost:3000/task/by-age/${userAgeCategory}`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    // הצגת המשימות
    tasksRes.data.forEach((task) => {
      const li = document.createElement("li");

      const pictureHtml = task.picture
  ? `<img src="http://localhost:3000${task.picture}" alt="תמונה של המשימה">`
  : "";


      li.innerHTML = `
        <div class="task-card">
          <h2>${task.desc}</h2>
          <p>ניקוד: ${task.points}</p>
          ${pictureHtml}
          <button class="done-btn"
            data-task-id="${task._id}"
            data-task-points="${task.points}"
            data-task-desc="${task.desc}">
            בוצע
          </button>
        </div>
      `;

      taskList.appendChild(li);
    });
    function showLikeAnimation() {
      const like = document.createElement("div");
      like.className = "like-animation";
      like.innerHTML = "👍"; 
      document.body.appendChild(like);
    
      setTimeout(() => {
        like.remove();
      }, 1500);
    }
    
    
    // האזנה ללחיצה על כפתורי "בוצע"
    taskList.addEventListener("click", async (event) => {
      if (event.target.classList.contains("done-btn")) {
        const taskId = event.target.dataset.taskId;
        const taskDesc = event.target.dataset.taskDesc;
        const taskPoints = parseInt(event.target.dataset.taskPoints);
         
        try {
          await axios.patch(
            `http://localhost:3000/user/add-task/${userId}`,
            { taskId, taskDesc, taskPoints },
            {
              headers: { Authorization: `Bearer ${token}` },
            }
          );
          event.target.textContent = "בוצע ✅";
          event.target.disabled = true;
          event.target.classList.add("disabled-btn"); 
          showLikeAnimation();
        } catch (error) {
          console.error("שגיאה בהוספת המשימה:", error);
          alert("אירעה שגיאה בהוספת המשימה.");
        }
      }
    });
  } catch (error) {
    console.error("שגיאה במשיכת הנתונים:", error);
    alert("אירעה שגיאה בטעינת המשימות.");
  }
});
