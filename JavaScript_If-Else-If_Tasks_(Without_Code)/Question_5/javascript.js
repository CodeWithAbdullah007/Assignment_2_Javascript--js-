let hour = Number(prompt("Enter the hour (0-23):"));
let greeting;

if (hour >= 0 && hour < 12) {
    greeting = "Good Morning";
} else if (hour >= 12 && hour < 18) {
    greeting = "Good Afternoon";
} else if (hour >= 18 && hour <= 23) {
    greeting = "Good Evening";
} else {
    greeting = "Invalid hour";
}

alert(greeting);
