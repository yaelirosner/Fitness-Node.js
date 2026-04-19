import axios from "axios";

document.addEventListener("DOMContentLoaded", () => {
  const giftForm = document.getElementById("giftForm");
  const pictureInput = document.getElementById("picture");
  const preview = document.getElementById("preview");

  // הצגת תמונה ברגע שבוחרים קובץ
  pictureInput.addEventListener("change", () => {
    const file = pictureInput.files[0];
    if (file) {
      preview.src = URL.createObjectURL(file);
      preview.style.display = "block";
    } else {
      preview.style.display = "none";
      preview.src = "";
    }
  });

  giftForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const nameG = document.getElementById("nameG").value;
    const points = Number(document.getElementById("points").value) || 0;
    const amount = Number(document.getElementById("amount").value) || 0;
    const price = Number(document.getElementById("price").value) || 0;
    const pictureFile = pictureInput.files[0];

    if (!pictureFile) {
      alert("אנא בחר תמונה מהמחשב");
      return;
    }

    try {
      const token = localStorage.getItem("token");

      const formData = new FormData();
      formData.append("nameG", nameG);
      formData.append("points", points);
      formData.append("amount", amount);
      formData.append("price", price);
      formData.append("picture", pictureFile);

      const { data } = await axios.post("http://localhost:3000/gift/addGift", formData, {
        headers: {
          "Authorization": `Bearer ${token}`,
        }
      });

      alert("הטבה נוספה בהצלחה!");
      console.log("Gift added:", data);

      // איפוס הטופס
      giftForm.reset();

      // איפוס התמונה
      preview.src = "";
      preview.style.display = "none";

    } catch (error) {
      console.error("שגיאה בהוספת ההטבה:", error.response?.data?.msg || error.message);
      alert("שגיאה בהוספת ההטבה: " + (error.response?.data?.msg || error.message));
    }
  });
});
