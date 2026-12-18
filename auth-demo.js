
// ITALASI - DEMO LOGIN SYSTEM

// SIGN UP
const signupForm = document.getElementById("signupForm");

if (signupForm) {
    signupForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("fullName").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;
        const terms = document.getElementById("terms").checked;

        if (password.length < 8 || !/[0-9]/.test(password)) {
            alert("Password must have at least 8 characters and one number.");
            return;
        }

        if (password !== confirmPassword) {
            alert("Passwords do not match.");
            return;
        }

        if (!terms) {
            alert("Please accept the Terms & Conditions.");
            return;
        }

        // Save demo session (not a real account)
        localStorage.setItem("italasiDemoUser", JSON.stringify({
            name: name,
            email: email
        }));

        alert("Welcome to ITALASI, " + name + "!");

        window.location.href = "index.html";
    });
}


// SIGN IN
const signinForm = document.getElementById("signinForm");

if (signinForm) {
    signinForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;

        if (!email || !password) {
            alert("Please enter your email and password.");
            return;
        }

        // Demo login: accepts any valid email and non-empty password
        const name = email.split("@")[0];

        localStorage.setItem("italasiDemoUser", JSON.stringify({
            name: name,
            email: email
        }));

        alert("Login successful! Welcome to ITALASI.");

        window.location.href = "index.html";
    });
}


// LOGOUT
document.addEventListener("click", function(event) {
    if (event.target.closest(".italasi-logout")) {
        localStorage.removeItem("italasiDemoUser");
        alert("You have successfully logged out.");
        window.location.href = "index.html";
    }
});


// DISPLAY CUSTOMER LOGIN STATUS
const accountArea = document.getElementById("italasiAccountArea");

if (accountArea) {
    const user = JSON.parse(
        localStorage.getItem("italasiDemoUser") || "null"
    );

    accountArea.replaceChildren();

    if (user) {
        const welcome = document.createElement("span");
        welcome.textContent = "Welcome, " + user.name;

        const logout = document.createElement("button");
        logout.type = "button";
        logout.className = "italasi-logout";
        logout.textContent = "LOG OUT";

        accountArea.append(welcome, logout);
    } else {
        const login = document.createElement("a");
        login.href = "signin.html";
        login.textContent = "SIGN IN";

        const signup = document.createElement("a");
        signup.href = "signup.html";
        signup.textContent = "SIGN UP";

        accountArea.append(login, signup);
    }
}
