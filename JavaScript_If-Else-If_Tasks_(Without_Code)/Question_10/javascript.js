let age = Number(prompt("Enter your age:"));
let message;

if (age >= 18) {
    message = "Eligible to vote";
} else if (age >= 16 && age < 18) {
    message = "Soon eligible to vote";
} else if (age >= 0 && age < 16) {
    message = "Not eligible to vote yet";
} else {
    message = "Invalid age";
}

alert(message);
