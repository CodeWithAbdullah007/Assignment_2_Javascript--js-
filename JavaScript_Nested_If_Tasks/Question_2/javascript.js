let age = Number(prompt("Enter your age:"));
if (age >= 18) {
  if (age >= 60) {
    alert("Senior Citizen");
  } else {
    alert("Adult");
  }
} else {
  if (age >= 13) {
    alert("Teenager");
  } else {
    alert("Child");
  }
}
