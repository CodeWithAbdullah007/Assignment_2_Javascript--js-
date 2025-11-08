let num = Number(prompt("Enter a number:"));
let message;

if (num === 0) {
    message = "Zero";
} else if (num % 2 === 0) {
    message = "Even number";
} else if (num % 2 !== 0) {
    message = "Odd number";
} else {
    message = "Invalid input";
}

alert(message);
