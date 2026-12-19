// WAGERIVO LOGIN JAVASCRIPT

const loginForm = document.getElementById("loginForm");

const password = document.getElementById("password");

const togglePassword =
    document.getElementById("togglePassword");

const message = document.getElementById("message");


// SHOW AND HIDE PASSWORD

togglePassword.addEventListener("click", function () {

    if (password.type === "password") {

        password.type = "text";
        togglePassword.textContent = "Hide";

    } else {

        password.type = "password";
        togglePassword.textContent = "Show";

    }

});


// LOGIN FORM VALIDATION

loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const username =
        document.getElementById("username").value.trim();

    const userPassword = password.value;

    if (username === "" || userPassword === "") {

        message.textContent =
            "Please complete all fields.";

        message.style.color = "red";

        return;
    }

    message.textContent =
        "Login interface is working. Connect a secure backend to authenticate your account.";

    message.style.color = "#168c4b";

});