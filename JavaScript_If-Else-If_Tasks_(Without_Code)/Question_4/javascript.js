let marks = Number(prompt("Enter your marks:"));
let grade;

if (marks >= 90 && marks <= 100) {
    grade = "A";
} else if (marks >= 75 && marks < 90) {
    grade = "B";
} else if (marks >= 50 && marks < 75) {
    grade = "C";
} else if (marks < 50 && marks >= 0) {
    grade = "Fail";
} else {
    grade = "Invalid marks";
}

alert(grade);
