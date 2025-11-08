let marks = Number(prompt("Enter your marks:"));
let income = Number(prompt("Enter your family income:"));
if (marks >= 85) {
  if (income < 500000) {
    alert("Eligible for Scholarship");
  } else {
    alert("Not eligible due to high family income");
  }
} else {
  alert("Not eligible for Scholarship");
}
