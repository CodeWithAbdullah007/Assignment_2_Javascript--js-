let year = Number(prompt("Enter a year:"));
let result;

if (year % 400 === 0) {
    result = "Leap year";
} else if (year % 4 === 0 && year % 100 !== 0) {
    result = "Leap year";
} else {
    result = "Not a leap year";
}

alert(result);
