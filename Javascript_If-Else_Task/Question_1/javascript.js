let num = Number(prompt("Enter a number:"));
let message;

if (num > 0) {
    message = "Positive number";
} else if (num < 0) {
    message = "Negative number";
} else {
    message = "Zero";
}

alert(message);
