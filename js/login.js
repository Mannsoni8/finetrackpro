const loginForm = document.querySelector("#login-form");
const username = document.querySelector("#name");
const password = document.querySelector("#password");

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const usernameValue = username.value.trim();
  const passwordValue = password.value.trim();

  const users = JSON.parse(localStorage.getItem("users")) || [];

  const user = users.find((user) => {
    return user.username === usernameValue && user.password === passwordValue;
  });

  if (user) {
    localStorage.setItem("loggedInUser", JSON.stringify(user));
    window.location.href = "../dashboard/index.html";
  } else {
    alert("Invalid Username or Password");
  }
});
