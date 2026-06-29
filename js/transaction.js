let transactions = JSON.parse(localStorage.getItem(transactionKey)) || [];

let editId = null;

const transactionBody = document.getElementById("transactionBody");
const transactionForm = document.getElementById("transactionForm");

const modal = document.getElementById("transactionModal");
const tableAddBtn = document.getElementById("addTransaction");
const sidebarAddBtn = document.getElementById("sidebarAddBtn");
const closeBtn = document.getElementById("closeModal");

const searchInput = document.getElementById("searchInput");
const filterType = document.getElementById("filterType");

const exportBtn = document.getElementById("exportExcel");
const exportDataBtn = document.getElementById("exportDataBtn");
const resetDataBtn = document.getElementById("resetDataBtn");

function exportTransactions() {
  if (transactions.length === 0) {
    alert("No transactions to export.");
    return;
  }

  const worksheet = XLSX.utils.json_to_sheet(transactions);

  const workbook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(workbook, worksheet, "Transactions");

  XLSX.writeFile(workbook, "transactions.xlsx");
}

if (exportBtn) {
  exportBtn.addEventListener("click", exportTransactions);
}

if (exportDataBtn) {
  exportDataBtn.addEventListener("click", exportTransactions);
}

function resetTransactions() {
  const confirmReset = confirm("Delete all transactions?");

  if (!confirmReset) return;

  transactions = [];

  localStorage.setItem(transactionKey, JSON.stringify(transactions));

  renderTransactions();

  updateDashboard();

  updateChart();
}

if (resetDataBtn) {
  resetDataBtn.addEventListener("click", resetTransactions);
}

if (tableAddBtn) {
  tableAddBtn.addEventListener("click", () => {
    editId = null;

    transactionForm.reset();

    document.getElementById("saveBtn").textContent = "Save Transaction";

    modal.classList.add("show");
  });
}

if (sidebarAddBtn) {
  sidebarAddBtn.addEventListener("click", () => {
    editId = null;

    transactionForm.reset();

    document.getElementById("saveBtn").textContent = "Save Transaction";

    modal.classList.add("show");
  });
}

if (closeBtn) {
  closeBtn.addEventListener("click", () => {
    modal.classList.remove("show");
  });
}

if (transactionForm) {
  transactionForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const title = document.getElementById("title").value.trim();

    const amount = Number(document.getElementById("amount").value);

    const category = document.getElementById("category").value;

    const type = document.getElementById("type").value;

    const date = document.getElementById("date").value;

    if (editId) {
      const index = transactions.findIndex((t) => t.id === editId);

      transactions[index] = {
        id: editId,

        title,

        amount,

        category,

        type,

        date,
      };

      editId = null;

      document.getElementById("saveBtn").textContent = "Save Transaction";
    } else {
      transactions.push({
        id: Date.now(),

        title,

        amount,

        category,

        type,

        date,
      });
    }

    localStorage.setItem(transactionKey, JSON.stringify(transactions));

    transactionForm.reset();

    modal.classList.remove("show");

    renderTransactions();

    updateDashboard();

    updateChart();
  });
}

if (searchInput) {
  searchInput.addEventListener("input", () => {
    renderTransactions(searchInput.value);
  });
}

if (filterType) {
  filterType.addEventListener("change", () => {
    renderTransactions(searchInput.value);
  });
}

function renderTransactions(search = "") {
  if (!transactionBody) return;

  transactionBody.innerHTML = "";

  const filter = filterType.value;

  const filteredTransactions = transactions.filter((transaction) => {
    const matchesSearch =
      transaction.title.toLowerCase().includes(search.toLowerCase()) ||
      transaction.category.toLowerCase().includes(search.toLowerCase());

    const matchesFilter = filter === "All" || transaction.type === filter;

    return matchesSearch && matchesFilter;
  });

  if (filteredTransactions.length === 0) {
    transactionBody.innerHTML = `
        <tr>
            <td colspan="6" style="text-align:center;padding:40px;">
                No Transactions Found
            </td>
        </tr>
        `;

    return;
  }

  filteredTransactions.forEach((transaction) => {
    transactionBody.innerHTML += `

        <tr>

            <td>${transaction.title}</td>

            <td>${transaction.category}</td>

            <td>${transaction.type}</td>

            <td>₹${transaction.amount}</td>

            <td>${transaction.date}</td>

            <td>

                <div class="action-buttons">

                    <button
                        class="edit-btn"
                        onclick="editTransaction(${transaction.id})">

                        <i class="ri-edit-line"></i>

                    </button>

                    <button
                        class="delete-btn"
                        onclick="deleteTransaction(${transaction.id})">

                        <i class="ri-delete-bin-line"></i>

                    </button>

                </div>

            </td>

        </tr>

        `;
  });
}

function deleteTransaction(id) {
  if (!confirm("Delete this transaction?")) return;

  transactions = transactions.filter((t) => t.id !== id);

  localStorage.setItem(transactionKey, JSON.stringify(transactions));

  renderTransactions();

  updateDashboard();

  updateChart();
}

function editTransaction(id) {
  const transaction = transactions.find((t) => t.id === id);

  if (!transaction) return;

  editId = id;

  document.getElementById("title").value = transaction.title;

  document.getElementById("amount").value = transaction.amount;

  document.getElementById("category").value = transaction.category;

  document.getElementById("type").value = transaction.type;

  document.getElementById("date").value = transaction.date;

  document.getElementById("saveBtn").textContent = "Update Transaction";

  modal.classList.add("show");
}

renderTransactions();

updateDashboard();

updateChart();
