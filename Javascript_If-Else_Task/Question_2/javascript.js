let age = Number(prompt("Enter your age:"));
let category;

if (age >= 0 && age <= 12) {
    category = "Child";
} else if (age >= 13 && age <= 19) {
    category = "Teenager";
} else if (age >= 20 && age <= 59) {
    category = "Adult";
} else if (age >= 60) {
    category = "Senior citizen";
} else {
    category = "Invalid age";
}

alert(category);
