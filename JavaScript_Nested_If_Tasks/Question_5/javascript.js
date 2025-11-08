let age = Number(prompt("Enter your age:"));
let nationality = prompt("Enter your nationality:").toLowerCase();
if (nationality === "indian") {
  if (age >= 18) {
    alert("Eligible to vote");
  } else {
    alert("Not eligible to vote");
  }
} else {
  alert("Not eligible due to nationality");
}
