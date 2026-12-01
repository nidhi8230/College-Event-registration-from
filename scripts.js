
const form = document.getElementById("registrationForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const eventName = document.getElementById("event").value;
    const year = document.querySelector(
        'input[name="year"]:checked'
    );

    if (!name || !email || !mobile || !eventName || !year) {

        message.textContent = "Please fill all fields!";
        message.style.color = "red";

    } else {

        message.textContent =
            "Registration successful for " + name;

        message.style.color = "green";
        form.reset();
    }
});
