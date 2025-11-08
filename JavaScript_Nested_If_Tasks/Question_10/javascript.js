let experience = Number(prompt("Enter your years of experience:"));
let skills = prompt("Enter your skill level (beginner/intermediate/advanced):").toLowerCase();
if (experience >= 5) {
  if (skills === "advanced") {
    alert("Eligible for senior position");
  } else if (skills === "intermediate") {
    alert("Eligible for mid-level position");
  } else {
    alert("Invalid skill level");
  }
} else {
  if (skills === "beginner") {
    alert("Eligible for entry-level position");
  } else if (skills === "intermediate") {
    alert("Eligible for mid-level position");
  } else {
    alert("Invalid skill level");
  }
}
