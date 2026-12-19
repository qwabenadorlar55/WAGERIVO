// WAGERIVO REGISTRATION JAVASCRIPT

function toggleVisibility(id, button) {

    const field = document.getElementById(id);

    if (field.type === "password") {
        field.type = "text";
        button.textContent = "Hide";
    } else {
        field.type = "password";
        button.textContent = "Show";
    }
}


// REGISTRATION VALIDATION

const registerForm =
    document.getElementById("registerForm");

const message =
    document.getElementById("message");


registerForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const fullname =
        document.getElementById("fullname").value.trim();

    const username =
        document.getElementById("username").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const phone =
        document.getElementById("phone").value.trim();

    const dob =
        document.getElementById("dob").value;

    const password =
        document.getElementById("password").value;

    const confirmPassword =
        document.getElementById("confirmPassword").value;

    const terms =
        document.getElementById("terms").checked;


    if (!fullname || !username || !email ||
        !phone || !dob || !password || !confirmPassword) {

        message.textContent = "Please complete all fields.";
        message.style.color = "red";
        return;
    }


    // CHECK DATE OF BIRTH

    const birthDate = new Date(dob + "T00:00:00");
    const today = new Date();

    if (birthDate > today) {
        message.textContent = "Invalid date of birth.";
        message.style.color = "red";
        return;
    }

    let age = today.getFullYear() - birthDate.getFullYear();

    const birthdayPassed =
        today.getMonth() > birthDate.getMonth() ||
        (today.getMonth() === birthDate.getMonth() &&
        today.getDate() >= birthDate.getDate());

    if (!birthdayPassed) age--;


    if (age < 18) {
        message.textContent =
            "You must be at least 18 years old to be eligible.";
        message.style.color = "red";
        return;
    }


    if (password.length < 8) {
        message.textContent =
            "Password must contain at least 8 characters.";
        message.style.color = "red";
        return;
    }


    if (password !== confirmPassword) {
        message.textContent =
            "Passwords do not match.";
        message.style.color = "red";
        return;
    }


    if (!terms) {
        message.textContent =
            "Please accept the Terms and Conditions.";
        message.style.color = "red";
        return;
    }


    message.textContent =
        "Registration interface validated. Connect the secure backend to create your account.";

    message.style.color = "green";

});