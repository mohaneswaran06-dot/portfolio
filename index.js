
// Mobile Navigation

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("active");

    menuBtn.textContent =
        navLinks.classList.contains("active") ? "✕" : "☰";
});

// Close menu after clicking a navigation link

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuBtn.textContent = "☰";
    });
});

// Typing Animation

const roles = [
    "Web Developer"
    
   
];

let roleIndex = 0;

const typingElement = document.getElementById("typing");

function changeRole() {
    typingElement.textContent = roles[roleIndex];

    roleIndex = (roleIndex + 1) % roles.length;
}

changeRole();
setInterval(changeRole, 2000);

// Footer year

document.querySelector("footer p").textContent =
    `© ${new Date().getFullYear()} Mohaneswaran N. All Rights Reserved.`;
