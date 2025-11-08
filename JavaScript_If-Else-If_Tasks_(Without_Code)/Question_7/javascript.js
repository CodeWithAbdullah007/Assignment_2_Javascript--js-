let speed = Number(prompt("Enter your speed (km/h):"));
let message;

if (speed < 0) {
    message = "Invalid speed";
} else if (speed < 60) {
    message = "Safe driving";
} else if (speed >= 60 && speed < 80) {
    message = "Warning: Speed limit approaching";
} else if (speed >= 80) {
    message = "Speeding violation! Fine imposed";
}

alert(message);
