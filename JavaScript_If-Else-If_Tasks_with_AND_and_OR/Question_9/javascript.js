let hours = Number(prompt("Enter your working hours:"));
let rate = Number(prompt("Enter your hourly rate:"));
let payStatus;

if (hours > 40 && rate > 200) {
  payStatus = "Overtime pay applicable";
} else if (hours > 40 && rate <= 200) {
  payStatus = "No overtime pay";
} else if (hours <= 40) {
  payStatus = "No overtime";
} else {
  payStatus = "Invalid input";
}

alert(payStatus);
