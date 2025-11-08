let attendance = Number(prompt("Enter your attendance percentage:"));
let message;

if (attendance >= 75 && attendance <= 100) {
    message = "Eligible for exam";
} else if (attendance >= 60 && attendance < 75) {
    message = "Warning: Attend more classes";
} else if (attendance < 60 && attendance >= 0) {
    message = "Not eligible for exam";
} else {
    message = "Invalid attendance";
}

alert(message);
