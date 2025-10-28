function ShowPssword() {
  var password = document.getElementById("password");
  var show_password = document.getElementById("showpassword");
  if (password.type === "password") {
    password.type = "text";
    show_password.classList.remove("fa-eye");
    show_password.classList.add("fa-eye-slash");
  } else {
    password.type = "password";
    show_password.classList.remove("fa-eye-slash");
    show_password.classList.add("fa-eye");
  }
} 