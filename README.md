# ⚙️ Website Functionality

## 1. User Registration

* New users can create an account by providing a username, email address, and password.
* User information is securely stored in the browser's **Local Storage**.
* Duplicate email registrations are prevented.

---

## 2. User Login

* Registered users can log in using their username and password.
* After successful authentication, the user is redirected to the dashboard.
* The logged-in user's session is maintained using **Local Storage** until they log out.

---

## 3. Dashboard Overview

The dashboard provides a real-time summary of the user's financial data, including:

* 💰 Current Balance
* 📈 Total Income
* 📉 Total Expenses
* 💵 Total Savings
* 📊 Cash Flow Analysis Chart

All statistics update automatically whenever transactions are added, edited, or deleted.

---

## 4. Transaction Management

Users can manage their finances through the transaction module.

### Add Transaction

* Create a new income or expense entry.
* Specify:

  * Title
  * Amount
  * Category
  * Transaction Type (Income/Expense)
  * Date

### Edit Transaction

* Modify any existing transaction.
* Dashboard statistics and charts update automatically.

### Delete Transaction

* Remove unwanted transactions.
* Financial summaries are recalculated instantly.

---

## 5. Search and Filter

Users can quickly locate transactions by:

* Searching using transaction title or category.
* Filtering by:

  * All Transactions
  * Income
  * Expense

---

## 6. Financial Analytics

The application visualizes financial data using **Chart.js**.

* Income and Expense comparison
* Dynamic chart updates
* Real-time data visualization

---

## 7. Notification System

The application maintains a notification history for important actions such as:

* Transaction Added
* Transaction Updated
* Transaction Deleted

Users can also clear all notifications from the notification panel.

---

## 8. Settings

The Settings page allows users to personalize the application.

Users can:

* Update their profile name.
* Select a preferred currency.
* Save profile preferences.

All settings are stored locally and automatically loaded during future sessions.

---

## 9. Dark Mode

The application supports Light and Dark themes.

* Theme preference is saved in Local Storage.
* The selected theme is restored automatically when the user revisits the application.

---

## 10. Export Transactions

Users can export all transactions into an Excel (.xlsx) file for backup, reporting, or further analysis.

---

## 11. Logout

The Logout feature securely ends the current session by removing the logged-in user information and redirecting the user to the Login page.

---

# 🔄 Application Workflow

1. User registers a new account.
2. User logs in with valid credentials.
3. Dashboard loads personalized financial data.
4. User adds, edits, or deletes transactions.
5. Dashboard statistics, charts, and notifications update automatically.
6. User can search, filter, or export transaction data.
7. User updates profile settings if required.
8. User logs out securely.

---

## 💾 Data Storage

The application uses the browser's **Local Storage** to persist data without requiring a backend server.

Stored information includes:

* Registered Users
* Login Session
* Transactions
* Notifications
* User Preferences
* Theme Settings
