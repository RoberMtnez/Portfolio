// Efecto de fondo en el navbar al hacer scroll
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Efecto de máquina de escribir para los roles
const textElement = document.getElementById('dynamic-text');
const words = ['Python', 'Flutter'];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
        // Borrar texto
        textElement.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        // Escribir texto
        textElement.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }

    // Velocidad de escritura
    let typeSpeed = isDeleting ? 100 : 200;

    // Lógica para cambiar de palabra
    if (!isDeleting && charIndex === currentWord.length) {
        typeSpeed = 2000; // Pausa al finalizar la palabra
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typeSpeed = 500; // Pausa antes de la siguiente palabra
    }

    setTimeout(typeEffect, typeSpeed);
}

// Iniciar el efecto de escritura cuando cargue el documento
document.addEventListener('DOMContentLoaded', () => {
    typeEffect();
});