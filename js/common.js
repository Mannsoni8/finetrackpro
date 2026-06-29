const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

if (!loggedInUser) {
  window.location.href = "../login/index.html";
}

const transactionKey = `transactions_${loggedInUser.email}`;

const username = document.getElementById("username");

if (username) {
  username.textContent = loggedInUser.username;
}

const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    if (confirm("Logout?")) {
      localStorage.removeItem("loggedInUser");
      window.location.href = "../login/index.html";
    }
  });
}

const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themeToggle.innerHTML = '<i class="ri-sun-line"></i>';
  }

  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
      localStorage.setItem("theme", "dark");

      themeToggle.innerHTML = '<i class="ri-sun-line"></i>';
    } else {
      localStorage.setItem("theme", "light");

      themeToggle.innerHTML = '<i class="ri-moon-line"></i>';
    }
  });
}


const menuBtn = document.getElementById("menuBtn");
const sidebar = document.querySelector("aside");

if (menuBtn && sidebar) {
  menuBtn.addEventListener("click", () => {
    sidebar.classList.toggle("show");
  });
}
