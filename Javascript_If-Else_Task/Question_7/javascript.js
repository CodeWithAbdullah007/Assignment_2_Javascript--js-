let password = prompt("Enter your password:");
let length = password.length;
let strength;

if (length < 6) {
    strength = "Weak password";
} else if (length >= 6 && length < 10) {
    strength = "Moderate password";
} else if (length === 10) {
    strength = "Strong password";
} else {
    strength = "Very strong password";
}

alert(strength);
