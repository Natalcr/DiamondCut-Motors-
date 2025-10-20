function validateForm() {
    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;
    var errorMessage = document.getElementById("errorMessage");

    errorMessage.innerText = '';

    if (!email.includes('@')) {
        errorMessage.innerText = 'Email must contain an @';
        return;
    }

    if (password.length < 8) {
        errorMessage.innerText = 'Password must be at least 8 characters';
        return;
    }

    alert('Form is valid');

    if (confirm("Do you agree?")) {
        alert("You clicked OK!");
        window.location.href = "HomePage.html";
    } else {
        alert("You clicked Cancel!");
    }

    var name = prompt("What is your name?");
    if (name != null) {
        alert("Hello " + name);
    }
}