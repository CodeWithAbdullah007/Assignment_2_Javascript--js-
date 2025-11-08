let age = Number(prompt("Enter your age:"));
let citizenship = prompt("Enter your citizenship:").toLowerCase();
let result;

if (age >= 18 && citizenship === "india") {
  result = "Eligible to vote";
} else if (age < 18 && citizenship === "india") {
  result = "Not eligible to vote";
} else if (citizenship !== "india") {
  result = "Not eligible due to citizenship";
} else {
  result = "Invalid input";
}

alert(result);
