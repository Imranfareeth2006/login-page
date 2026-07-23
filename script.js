function login() {

    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value.trim();

    // Password validation
    let passwordPattern =
        /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/;

    if (username === "") {
        alert("Please enter your username.");
        return;
    }

    if (!passwordPattern.test(password)) {
        alert(
            "Password must contain:\n" +
            "• At least 8 characters\n" +
            "• One uppercase letter\n" +
            "• One lowercase letter\n" +
            "• One number\n" +
            "• One special character"
        );
        return;
    }

    alert("Login Successful!");

    // Redirect to home page
    window.location.href = "home.html";
}