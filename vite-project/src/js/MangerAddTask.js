import axios from "axios";

document.addEventListener("DOMContentLoaded", () => {
  const taskForm = document.getElementById("taskForm");
  const pictureInput = document.getElementById("picture");
  const previewImage = document.getElementById("previewImage");

  // תצוגה מקדימה של התמונה
  pictureInput.addEventListener("change", () => {
    const file = pictureInput.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        previewImage.src = e.target.result;
        previewImage.style.display = "block";
      };
      reader.readAsDataURL(file);
    } else {
      previewImage.style.display = "none";
    }
  });

  taskForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const desc = document.getElementById("desc").value;
    const points = Number(document.getElementById("points").value);
    const ageCategory = document.getElementById("ageCategory").value;
    const picture = pictureInput.files[0];

    if (!picture) {
      alert("אנא בחר תמונה מהמחשב");
      return;
    }

    try {
      const token = localStorage.getItem("token");

      const formData = new FormData();
      formData.append("desc", desc);
      formData.append("points", points);
      formData.append("ageCategory", ageCategory);
      formData.append("picture", picture);

      const { data } = await axios.post("http://localhost:3000/task", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          "Authorization": `Bearer ${token}`,
        },
      });

      alert("המשימה נוספה בהצלחה!");
      console.log("Task added:", data);
      taskForm.reset();
      previewImage.style.display = "none";

    } catch (error) {
      console.error("שגיאה בהוספת המשימה:", error.response?.data?.msg || error.message);
      alert("שגיאה בהוספת המשימה: " + (error.response?.data?.msg || error.message));
    }
  });
});
