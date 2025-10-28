function login() {
    var username = document.getElementById("username").value;
    var password = document.getElementById("password").value;
    var notif_success = document.getElementById("login_success");
    var notif_failed = document.getElementById("login_failed");
    console.log("Username: " + username);
    console.log("Password: " + password);
    
    if (username == "403187101" && password == "12345") {
        setTimeout(() => {
            notif_success.style.display = "block";
        }, 0);
        setTimeout(() => {
            notif_success.style.display = "none";
            window.open("../html/student-panel.html");
        }, 2000);
        notif_failed.style.display = "none";
        
    } else {
        setTimeout(() => {
            notif_failed.style.display = "block";
        }, 0);
        setTimeout(() => {
            notif_failed.style.display = "none";
        }, 2000);
        notif_success.style.display = "none";
    }
}