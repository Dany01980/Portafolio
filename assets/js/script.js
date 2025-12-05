// ================= Sticky Header con sombra ====================
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
    header.classList.toggle('sticky', window.scrollY > 100);
});

// ================== ScrollSpy moderno con Intersection Observer ==================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('header nav a');

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href').includes(id)) {
                    link.classList.add('active');
                }
            });
        }
    });
}, {
    threshold: 0.6
});

sections.forEach(section => observer.observe(section));

/*=============== scroll reveal ===============*/
ScrollReveal({
    reset: true,
    distance: '80px',
    duration: 2000,
    delay: 200
});

ScrollReveal().reveal('.home-content, .heading, .home-img, .services-container, .portfolio-box, .contact form, .about-img, .about-content', { origin: 'bottom' });

// ========= TYPED.JS ANIMACIÓN DE TEXTO =========
const typed = new Typed('.multiple-text', {
    strings: ['Desarrollador Frontend', 'Full Stack en formación', 'Desarrollador web'],
    typeSpeed: 100,
    backSpeed: 100,
    loop: true,
    backDelay: 1500,
    startDelay: 500,
    showCursor: true,
    cursorChar: '|'
});
