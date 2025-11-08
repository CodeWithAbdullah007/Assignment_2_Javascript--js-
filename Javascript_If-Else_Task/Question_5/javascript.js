let color = prompt("Enter traffic light color (red, yellow, green):").toLowerCase();
let action;

if (color === "red") {
    action = "Stop";
} else if (color === "yellow") {
    action = "Get ready";
} else if (color === "green") {
    action = "Go";
} else {
    action = "Invalid signal";
}

alert(action);
