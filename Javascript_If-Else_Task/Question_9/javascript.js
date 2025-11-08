let bmi = Number(prompt("Enter your BMI value:"));
let category;

if (bmi < 18.5) {
    category = "Underweight";
} else if (bmi >= 18.5 && bmi <= 24.9) {
    category = "Normal";
} else if (bmi >= 25 && bmi <= 29.9) {
    category = "Overweight";
} else if (bmi >= 30) {
    category = "Obese";
} else {
    category = "Invalid BMI";
}

alert(category);
