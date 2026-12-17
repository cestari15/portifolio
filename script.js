// Efeito de digitação no Hero
const typingTarget = document.querySelector(".typing-target");
const phrases = [
    "Full Stack.",
    "em Node.js & Laravel.",
    "em React & TypeScript.",
    "de Sistemas & IA."
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    if (!typingTarget) return;
    const current = phrases[phraseIndex];

    if (isDeleting) {
        typingTarget.textContent = current.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingTarget.textContent = current.substring(0, charIndex + 1);
        charIndex++;
    }

    let speed = isDeleting ? 40 : 85;

    if (!isDeleting && charIndex === current.length) {
        isDeleting = true;
        speed = 1800;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        speed = 350;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();

// Navbar com fundo mais sólido ao rolar
const navbar = document.querySelector(".navbar");
window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 40);
});
