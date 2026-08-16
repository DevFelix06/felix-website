const form = document.getElementById("contactForm");
form.addEventListener("submit", function(event) {
    event.preventDefault();
});
const name = document.getElementById("name").value;
const email = document.getElementById("email").value;
const message = document.getElementById("message").value;
const subject = "Message from my website";

const body = `Name: ${name}
Email: ${email}

Message:
${message}`;
window.location.href =
    `mailto:YOUR_EMAIL?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    