let height = Number(prompt("Enter height in meters:"));
let weight = Number(prompt("Enter weight in kg:"));
if (height > 0 && weight > 0) {
  let bmi = weight / (height * height);
  if (bmi < 18.5) {
    alert("Underweight");
  } else if (bmi >= 18.5 && bmi < 25) {
    alert("Normal weight");
  } else {
    alert("Overweight");
  }
} else {
  alert("Invalid input");
}
