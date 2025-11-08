let temperature = Number(prompt("Enter the temperature:"));
let result;

if (temperature < 0 || temperature > 35) {
  result = "Wear heavy clothes";
} else if (temperature >= 0 && temperature <= 20) {
  result = "Wear a jacket";
} else if (temperature > 20 && temperature <= 35) {
  result = "Wear light clothes";
} else {
  result = "Invalid input";
}

alert(result);
