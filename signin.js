let usersDatabase = JSON.parse(localStorage.getItem("medAssistUsers")) || [
  {
    email: "admin@medlab.com",
    password: "admin123",
  },
];
let userEmail = document.getElementById("loginEmail1");
let userPassword = document.getElementById("inputPassword5");
let continueBtn = document.getElementById("continueBtn");
let emailError = document.getElementById("emailError");
let passwordError = document.getElementById("passwordError");

continueBtn.addEventListener("click", (logIn) => {
  emailError.innerHTML = "";
  passwordError.innerHTML = "";
  if (userEmail.value.trim() === "") {
    emailError.innerHTML = "<p>email field cannot be empty</p>";

    return;
  }
  if (!userEmail.value.includes("@") || !userEmail.value.includes(".")) {
    emailError.innerHTML = "<p>enter a valid email</p>";
    return;
  }
  if (userPassword.value.trim() === "") {
    passwordError.innerHTML = "<p>password field cannot be empty</p>";

    return;
  }
  if (userPassword.value.length < 6) {
    passwordError.innerHTML = "<p>Password must be at least 6 characters</p>";

    return;
  }
  if (userPassword.value.length < 6) {
    passwordError.innerHTML = "<p>Password must be at least 6 characters</p>";

    return;
  }

  let user = usersDatabase.find((u) => u.email === userEmail.value.trim());
  if (!user) {
    emailError.innerHTML = "<p>email has not been registered. sign up</p>";
    return;
  }
  if (user.password !== userPassword.value) {
    passwordError.innerHTML = "<p>incorrect password</p>";
    return;
  }

  sessionStorage.setItem("currentUser", JSON.stringify(user));
  alert("Login successful");
  window.location.href = "dashboard.html";
});
