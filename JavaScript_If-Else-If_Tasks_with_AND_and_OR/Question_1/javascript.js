let num = Number(prompt("Enter a number:"));
let result;

if (num % 2 === 0 && num > 0) {
  result = "Even and Positive number";
} else if (num % 2 === 0 && num < 0) {
  result = "Even but Negative number";
} else if (num % 2 !== 0) {
  result = "Odd number";
} else {
  result = "Zero";
}

alert(result);
