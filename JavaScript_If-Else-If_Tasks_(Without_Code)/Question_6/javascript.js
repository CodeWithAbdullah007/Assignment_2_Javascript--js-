let amount = Number(prompt("Enter your purchase amount:"));
let discount;

if (amount >= 5000) {
    discount = "20% discount";
} else if (amount >= 2000 && amount < 5000) {
    discount = "10% discount";
} else if (amount < 2000 && amount >= 0) {
    discount = "No discount available";
} else {
    discount = "Invalid amount";
}

alert(discount);
