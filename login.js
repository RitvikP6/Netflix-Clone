document.getElementById("loginForm").addEventListener("submit", function (event) {
    event.preventDefault();

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if (email === "ritvik6p2013@gmail.com" && password === "Pathangey2013") {
        sessionStorage.setItem("loggedIn", "true"); // Store login status
        window.location.href = "success.html"; // Redirect to success page
    } else {
        document.getElementById("errorMessage").textContent = "Invalid Email or Password!";
    }
});

// Show/Hide Password Toggle
document.getElementById("togglePassword").addEventListener("click", function () {
    let passwordField = document.getElementById("password");
    passwordField.type = passwordField.type === "password" ? "text" : "password";
});
