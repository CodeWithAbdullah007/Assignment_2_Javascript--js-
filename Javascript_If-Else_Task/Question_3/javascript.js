let temp = Number(prompt("Enter the temperature:"));
let message;

if (temp < 0) {
    message = "Freezing cold!";
} else if (temp >= 0 && temp <= 15) {
    message = "Cold weather";
} else if (temp >= 16 && temp < 30) {
    message = "Pleasant day";
} else if (temp === 30) {
    message = "Hot day";
} else {
    message = "Very hot!";
}

alert(message);
