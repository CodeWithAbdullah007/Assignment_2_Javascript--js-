let units = Number(prompt("Enter number of units consumed:"));
let rate;
let bill;

if (units >= 0 && units <= 100) {
    rate = 5;
} else if (units >= 101 && units <= 200) {
    rate = 7;
} else if (units >= 201 && units < 500) {
    rate = 10;
} else if (units === 500) {
    rate = 12;
} else if (units > 500) {
    rate = 12;
} else {
    rate = 0;
}

if (rate === 0) {
    alert("Invalid units entered");
} else {
    bill = units * rate;
    alert("Your electricity bill is ₹" + bill);
}
