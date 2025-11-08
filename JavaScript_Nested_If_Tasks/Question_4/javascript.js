let amount = Number(prompt("Enter purchase amount:"));
let membership = prompt("Enter membership (Gold/Silver/Bronze):").toLowerCase();
if (amount >= 5000) {
  if (membership === "gold") {
    alert("20% discount");
  } else if (membership === "silver") {
    alert("15% discount");
  } else if (membership === "bronze") {
    alert("10% discount");
  } else {
    alert("Invalid membership");
  }
} else {
  if (membership === "gold") {
    alert("5% discount");
  } else if (membership === "silver") {
    alert("3% discount");
  } else if (membership === "bronze") {
    alert("No discount");
  } else {
    alert("Invalid membership");
  }
}
