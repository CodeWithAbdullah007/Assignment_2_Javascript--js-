let salary = Number(prompt("Enter your monthly salary:"));
let creditScore = Number(prompt("Enter your credit score:"));
let loanStatus;

if (salary >= 50000 && creditScore >= 700) {
  loanStatus = "Loan Approved";
} else if (salary >= 50000 || creditScore >= 700) {
  loanStatus = "Loan Pending";
} else {
  loanStatus = "Loan Denied";
}

alert(loanStatus);
