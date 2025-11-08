let password = prompt("Enter your password:");
let hasUppercase = /[A-Z]/.test(password);
let hasNumber = /[0-9]/.test(password);
let result;

if (password.length >= 8 && hasUppercase && hasNumber) {
  result = "Strong password";
} else if (password.length >= 8 && (!hasUppercase || !hasNumber)) {
  result = "Weak password";
} else if (password.length < 8) {
  result = "Password too short";
} else {
  result = "Invalid input";
}

alert(result);
