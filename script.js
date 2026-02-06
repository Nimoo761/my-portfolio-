// -------------------------------
// Link Interactivity (Navigation)
// -------------------------------
document.querySelectorAll("a[href^='#']").forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();
        const section = document.querySelector(this.getAttribute("href"));
        if (section) {
            section.scrollIntoView({ behavior: "smooth" });
        }
    });
});

// -------------------------------
// Scroll Animation
// -------------------------------
const elements = document.querySelectorAll(".fade-in");

window.addEventListener("scroll", () => {
    elements.forEach(el => {
        const position = el.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;

        if (position < screenHeight - 100) {
            el.classList.add("show");
        }
    });
});

// -------------------------------
// Contact Form Validation
// -------------------------------
function validateForm() {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
        alert("Please fill in all fields.");
        return false;
    }

    if (!email.includes("@")) {
        alert("Please enter a valid email address.");
        return false;
    }

    alert("Form submitted successfully.");
    return true;
}

// -------------------------------
// User Engagement Feature
// -------------------------------
let clickCount = 0;

function increaseCounter() {
    clickCount++;
    document.getElementById("counter").innerText =
        "You have interacted " + clickCount + " times.";
}