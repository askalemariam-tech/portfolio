
const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('nav');

menuIcon.addEventListener('click', () => {
    menuIcon.classList.toggle('fa-times');
    navbar.classList.toggle('active');
});

const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('nav a');

window.addEventListener('scroll', () => {
    let current = 'home';
    sections.forEach(sec => {
        if (window.scrollY >= sec.offsetTop - 150) current = sec.id;
    });
    navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });

    
    menuIcon.classList.remove('fa-times');
    navbar.classList.remove('active');
});


navLinks.forEach(link => link.addEventListener('click', () => {
    menuIcon.classList.remove('fa-times');
    navbar.classList.remove('active');
}));

const words = ['Software Developer', 'Web Developer', 'UI/UX Designer', 'Front-End Developer', 'Back-End Developer'];
const target = document.querySelector('.typing-text span');
let w = 0, c = 0, deleting = false;

function type() {
    const word = words[w];
    target.textContent = word.substring(0, c);

    if (!deleting && c < word.length) { c++; setTimeout(type, 100); }
    else if (!deleting) { deleting = true; setTimeout(type, 1200); }
    else if (c > 0) { c--; setTimeout(type, 50); }
    else { deleting = false; w = (w + 1) % words.length; setTimeout(type, 300); }
}
type();

const contactForm = document.querySelector('.contact-form');
const formStatus = document.querySelector('.form-status');

contactForm.addEventListener('submit', async event => {
    event.preventDefault();

    const submitButton = contactForm.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    formStatus.hidden = false;
    formStatus.className = 'form-status';
    formStatus.textContent = 'Sending your message...';

    try {
        const response = await fetch(contactForm.action, {
            method: contactForm.method,
            body: new FormData(contactForm),
            headers: { Accept: 'application/json' }
        });

        if (!response.ok) {
            formStatus.classList.add('form-status--error');
            formStatus.textContent = 'Your message could not be sent. Please try again.';
            return;
        }

        contactForm.reset();
        formStatus.classList.add('form-status--success');
        formStatus.textContent = 'Thank you! Your message has been sent.';
    } catch {
        formStatus.classList.add('form-status--error');
        formStatus.textContent = 'Your message could not be sent. Please check your connection and try again.';
    } finally {
        submitButton.disabled = false;
    }
});