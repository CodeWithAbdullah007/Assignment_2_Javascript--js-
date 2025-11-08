let username = prompt("Enter username:");
let password = prompt("Enter password:");
if (username === "admin") {
  if (password === "admin123") {
    alert("Login successful");
  } else {
    alert("Incorrect password");
  }
} else {
  alert("Incorrect username");
}
