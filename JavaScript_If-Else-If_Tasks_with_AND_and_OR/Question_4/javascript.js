let age = Number(prompt("Enter your age:"));
let membership = prompt("Enter your membership (Gold/Silver/None):").toLowerCase();
let result;

if (age < 18 || membership === "gold") {
  result = "10% Discount";
} else if (age >= 18 && membership === "silver") {
  result = "5% Discount";
} else if (age >= 18 && membership === "none") {
  result = "No Discount";
} else {
  result = "Invalid input";
}

alert(result);
