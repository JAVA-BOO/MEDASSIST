let newUserEmail = document.getElementById("signUpEmail1");
let newUserPassword = document.getElementById("inputPassword6");
let newUserConfirmPassword = document.getElementById("inputPassword7");
let emailError = document.getElementById("emailError");
let passwordError = document.getElementById("passwordError");
let confirmPasswordError = document.getElementById("confirmPasswordError");
let continueNewBtn = document.getElementById("continueNewBtn");
let usersDatabase = JSON.parse(localStorage.getItem("medAssistUsers")) || [
  {
    email: "admin@medlab.com",
    password: "admin123",
  },
];

continueNewBtn.addEventListener("click", (signUp) => {
  emailError.innerHTML = "";
  passwordError.innerHTML = "";
  confirmPasswordError.innerHTML = "";
  if (newUserEmail.value.trim() === "") {
    emailError.innerHTML = "<p>email field cannot be empty</p>";
    // console.log("im working");
    return;
  }
  if (!newUserEmail.value.includes("@") || !newUserEmail.value.includes(".")) {
    emailError.innerHTML = "<p>enter a valid email</p>";
    return;
  }
  if (newUserPassword.value.trim() === "") {
    passwordError.innerHTML = "<p>password field cannot be empty</p>";
    return;
  }
  if (newUserPassword.value.length < 6) {
    passwordError.innerHTML = "<p>password must be at least 6 characters</p>";
    return;
  }
  if (newUserConfirmPassword.value.trim() === "") {
    confirmPasswordError.innerHTML = "<p>re-type password here</p>";
    return;
  }
  if (newUserConfirmPassword.value.trim() !== newUserPassword.value.trim()) {
    confirmPasswordError.innerHTML = "<p>password does not match</p>";
    return;
  }
  let existingUser = usersDatabase.find(
    (u) => u.email === newUserEmail.value.trim()
  );

  if (existingUser) {
    emailError.innerHTML = "<p>Email already registered</p>";
    console.log(existingUser);

    return;
  }
  let newUser = {
    email: newUserEmail.value,
    password: newUserPassword.value,
  };

  // alert("login Successful");
  usersDatabase.push(newUser);
  localStorage.setItem("medAssistUsers", JSON.stringify(usersDatabase));
  console.log(usersDatabase);

  window.location.href = "signUp2.html";
});
