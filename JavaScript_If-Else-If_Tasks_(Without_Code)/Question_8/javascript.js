let number = Number(prompt("Enter a number:"));
let message;

if (number >= 1 && number <= 10) {
    message = "Between 1 and 10";
} else if (number >= 11 && number <= 20) {
    message = "Between 11 and 20";
} else if (number >= 21 && number <= 30) {
    message = "Between 21 and 30";
} else {
    message = "Number is out of range";
}

alert(message);
