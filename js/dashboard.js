function updateDashboard() {
  let income = 0;
  let expense = 0;

  transactions.forEach((transaction) => {
    if (transaction.type === "Income") {
      income += Number(transaction.amount);
    } else {
      expense += Number(transaction.amount);
    }
  });

  const balance = income - expense;

  document.getElementById("balance").textContent =
    "₹" + balance.toLocaleString();

  document.getElementById("income").textContent = "₹" + income.toLocaleString();

  document.getElementById("expense").textContent =
    "₹" + expense.toLocaleString();

  document.getElementById("savings").textContent =
    "₹" + balance.toLocaleString();
}
