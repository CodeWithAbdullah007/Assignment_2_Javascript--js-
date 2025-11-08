let age = Number(prompt("Enter your age:"));
let category;

if (age >= 18) {
    category = "Adult";
} else if (age >= 13 && age <= 17) {
    category = "Teenager";
} else if (age >= 0 && age < 13) {
    category = "Child";
} else {
    category = "Invalid age";
}

alert(category);
