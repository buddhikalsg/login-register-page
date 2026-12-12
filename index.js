
/* =================================
   SELECT HTML ELEMENTS
================================= */

// Login Elements
const loginForm = document.querySelector("#login-form");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const message = document.querySelector("#message");

// Register Elements
const registerForm = document.querySelector("#register-form");
const registerBtn = document.querySelector("#register-btn");
const loginBtn = document.querySelector("#login-btn");

const fullnameInput = document.querySelector("#fullname");
const regEmailInput = document.querySelector("#reg-email");
const regPasswordInput = document.querySelector("#reg-password");
const confirmPasswordInput = document.querySelector("#confirm-password");
const registerMessage = document.querySelector("#register-message");


/* =================================
   LOGIN FORM
================================= */

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    // Get Registered Users
    const users = JSON.parse(localStorage.getItem("users")) || [];

    // Find Matching User
    const loggedUser = users.find(function(user) {

        return user.email === email &&
               user.password === password;

    });

    // Check Login
    if (email === "" || password === "") {

        message.textContent = "Please fill in all fields.";
        message.style.color = "red";

    } else if (loggedUser) {

        message.textContent = "Welcome " + loggedUser.fullname + "!";
        message.style.color = "green";

    } else {

        message.textContent = "Invalid email or password!";
        message.style.color = "red";

    }

});


/* =================================
   REGISTER FORM
================================= */

registerForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const fullname = fullnameInput.value.trim();
    const email = regEmailInput.value.trim();
    const password = regPasswordInput.value;
    const confirmPassword = confirmPasswordInput.value;

    // Get Registered Users
    const users = JSON.parse(localStorage.getItem("users")) || [];

    // Check Empty Fields
    if (
        fullname === "" ||
        email === "" ||
        password === "" ||
        confirmPassword === ""
    ) {

        registerMessage.textContent = "Please fill in all fields.";
        registerMessage.style.color = "red";

    }

    // Check Password Matching
    else if (password !== confirmPassword) {

        registerMessage.textContent = "Passwords do not match!";
        registerMessage.style.color = "red";

    }

    // Check Existing Email
    else if (users.find(function(user) {
        return user.email === email;
    })) {

        registerMessage.textContent = "Email already registered!";
        registerMessage.style.color = "red";

    }

    // Register New User
    else {

        const newUser = {
            fullname: fullname,
            email: email,
            password: password
        };

        users.push(newUser);

        localStorage.setItem("users", JSON.stringify(users));

        // Registration Success
        alert("Registration Successful!");

        // Switch to Login Form
        registerForm.classList.add("hidden");
        loginForm.classList.remove("hidden");

        // Fill Registered Email
        emailInput.value = email;

        // Clear Register Inputs
        registerForm.reset();

    }

});


/* =================================
   SHOW REGISTER FORM
================================= */

registerBtn.addEventListener("click", function() {

    loginForm.classList.add("hidden");
    registerForm.classList.remove("hidden");

});


/* =================================
   SHOW LOGIN FORM
================================= */

loginBtn.addEventListener("click", function() {

    registerForm.classList.add("hidden");
    loginForm.classList.remove("hidden");

});
