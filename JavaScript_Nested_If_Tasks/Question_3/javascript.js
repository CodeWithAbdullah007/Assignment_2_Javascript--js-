let marks = Number(prompt("Enter your marks:"));
if (marks >= 90) {
  alert("A Grade");
} else if (marks >= 75 && marks < 90) {
  if (marks >= 80) {
    alert("B Grade");
  } else {
    alert("C Grade");
  }
} else {
  alert("Fail");
}
