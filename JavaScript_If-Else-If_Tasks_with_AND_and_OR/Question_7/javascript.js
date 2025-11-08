let age = Number(prompt("Enter your age:"));
let license = prompt("Do you have a license? (Yes/No)").toLowerCase();
let result;

if (age >= 18 && license === "yes") {
  result = "Eligible to drive";
} else if (age < 18 && license === "yes") {
  result = "Not eligible to drive by age";
} else if (license === "no") {
  result = "You need a license to drive";
} else {
  result = "Invalid input";
}

alert(result);
