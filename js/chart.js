let cashFlowChart;

function updateChart() {
  if (!document.getElementById("cashFlowChart")) return;

  const income = [];
  const expense = [];
  const labels = [];

  transactions.forEach((transaction) => {
    labels.push(transaction.title);

    if (transaction.type === "Income") {
      income.push(transaction.amount);
      expense.push(0);
    } else {
      expense.push(transaction.amount);
      income.push(0);
    }
  });

  if (cashFlowChart) {
    cashFlowChart.destroy();
  }

  const ctx = document.getElementById("cashFlowChart").getContext("2d");

  cashFlowChart = new Chart(ctx, {
    type: "bar",

    data: {
      labels,

      datasets: [
        {
          label: "Income",

          data: income,

          backgroundColor: "#22c55e",
        },

        {
          label: "Expense",

          data: expense,

          backgroundColor: "#ef4444",
        },
      ],
    },

    options: {
      responsive: true,
      maintainAspectRatio: false,
    },
  });
}
