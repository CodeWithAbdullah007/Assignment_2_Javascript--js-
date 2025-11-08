let username = prompt("Enter username:");
let password = prompt("Enter password:");
let message;

if (!username || !password) {
    message = "Please enter username and password";
} else if (username === "admin" && password === "1234") {
    message = "Login successful";
} else {
    message = "Invalid credentials";
}

alert(message);
