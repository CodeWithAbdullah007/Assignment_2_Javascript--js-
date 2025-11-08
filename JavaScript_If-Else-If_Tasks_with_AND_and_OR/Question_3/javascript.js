let age = Number(prompt("Enter your age:"));
let student = prompt("Are you a student? (yes/no)").toLowerCase();
let result;

if (age >= 13 && age <= 19 && student === "yes") {
  result = "Teenager and Student";
} else if (age >= 13 && age <= 19 && student === "no") {
  result = "Teenager but not a Student";
} else if (age < 13 || age > 19) {
  result = "Not a Teenager";
} else {
  result = "Invalid input";
}

alert(result);
