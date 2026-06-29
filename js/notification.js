const notificationBtn = document.getElementById("notificationBtn");

const notificationDropdown = document.getElementById("notificationDropdown");

const notificationList = document.getElementById("notificationList");

const notificationCount = document.getElementById("notificationCount");
const clearBtn = document.getElementById("clearNotifications");

if (clearBtn) {
  clearBtn.addEventListener("click", () => {
    if (!confirm("Clear all notifications?")) return;

    notifications = [];

    localStorage.setItem("notifications", JSON.stringify(notifications));

    renderNotifications();
  });
}

let notifications = JSON.parse(localStorage.getItem("notifications")) || [];

function renderNotifications() {
  notificationList.innerHTML = "";

  notificationCount.textContent = notifications.length;

  if (notifications.length === 0) {
    notificationList.innerHTML = `<p class="empty">No Notifications</p>`;

    return;
  }

  notifications
    .slice()
    .reverse()
    .forEach((note) => {
      notificationList.innerHTML += `

        <div class="notification-item">

            ${note}

        </div>

        `;
    });
}

document.addEventListener("click", (e) => {
  if (
    !notificationBtn.contains(e.target) &&
    !notificationDropdown.contains(e.target)
  ) {
    notificationDropdown.classList.remove("show");
  }
});

notificationBtn.addEventListener("click", () => {
  notificationDropdown.classList.toggle("show");
});

renderNotifications();
addNotification("Income added successfully.");
addNotification("Transaction deleted.");
addNotification("Transaction updated.");
addNotification("Welcome back!");

document.addEventListener("click", (e) => {
  if (
    !notificationBtn.contains(e.target) &&
    !notificationDropdown.contains(e.target)
  ) {
    notificationDropdown.classList.remove("show");
  }
});
