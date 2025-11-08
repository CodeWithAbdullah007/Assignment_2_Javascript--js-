let marks = Number(prompt("Enter your marks:"));
let attendance = Number(prompt("Enter your attendance percentage:"));
let grade;

if (marks >= 75 && attendance >= 80) {
  grade = "Good student";
} else if (marks >= 75 && attendance < 80) {
  grade = "Needs to improve attendance";
} else if (marks < 75 && attendance >= 80) {
  grade = "Needs to improve marks";
} else if (marks < 75 && attendance < 80) {
  grade = "Needs improvement in both";
} else {
  grade = "Invalid input";
}

alert(grade);
