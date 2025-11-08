let num = Number(prompt("Enter a number:"));
if (num > 0) {
  if (num % 2 === 0) {
    alert("Positive Even number");
  } else {
    alert("Positive Odd number");
  }
} else if (num < 0) {
  if (num % 2 === 0) {
    alert("Negative Even number");
  } else {
    alert("Negative Odd number");
  }
} else {
  alert("Zero");
}
