let units = Number(prompt("Enter units consumed:"));
let time = prompt("Enter time of day (day/night):").toLowerCase();
if (units > 300) {
  if (time === "day") {
    alert("₹12 per unit");
  } else if (time === "night") {
    alert("₹10 per unit");
  } else {
    alert("Invalid time");
  }
} else {
  if (time === "day") {
    alert("₹5 per unit");
  } else if (time === "night") {
    alert("₹6 per unit");
  } else {
    alert("Invalid time");
  }
}
