document.addEventListener("DOMContentLoaded", () => {
    const weightInput = document.getElementById("weight");
    const heightInput = document.getElementById("height");
    const calculateBtn = document.getElementById("calculateBtn");
    const resultDiv = document.getElementById("result");

    calculateBtn.addEventListener("click", () => {
        const weight = parseFloat(weightInput.value);
        const height = parseFloat(heightInput.value);

        // בדיקה שהקלט תקין
        if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
            resultDiv.textContent = "נא להכניס ערכים תקינים למשקל ולגובה.";
            resultDiv.className = "result error";
            return;
        }

        const heightInMeters = height / 100;
        const bmi = weight / (heightInMeters * heightInMeters);
        const formattedBmi = bmi.toFixed(2);

        let bmiCategory = "";
        let resultClass = "result";

        if (bmi < 18.5) {
            bmiCategory = "תת-משקל";
            resultClass += " underweight";
        } else if (bmi >= 18.5 && bmi < 24.9) {
            bmiCategory = "משקל תקין";
            resultClass += " normal";
        } else if (bmi >= 25 && bmi < 29.9) {
            bmiCategory = "עודף משקל";
            resultClass += " overweight";
        } else {
            bmiCategory = "השמנה";
            resultClass += " obese";
        }

        resultDiv.innerHTML = `
            <h2>ה-BMI שלך הוא: ${formattedBmi}</h2>
            <p>קטגוריה: ${bmiCategory}</p>
        `;
        resultDiv.className = resultClass;
    });
});