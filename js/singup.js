const signForm = document.querySelector("#signup-form");
const username = document.querySelector("#name");
const email = document.querySelector("#email");
const password = document.querySelector("#password");

signForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const usernameValue = username.value.trim();
  const emailValue = email.value.trim();
  const passwordValue = password.value.trim();

  const users = JSON.parse(localStorage.getItem("users")) || [];

  const userExists = users.find((user) => user.email === emailValue);

  if (userExists) {
    alert("Email already registered");
    return;
  }

  const user = {
    username: usernameValue,
    email: emailValue,
    password: passwordValue,
  };

  users.push(user);

  localStorage.setItem("users", JSON.stringify(users));

  alert("Registration Successful!");

  window.location.href = "../login/index.html";
});
