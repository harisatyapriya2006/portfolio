// Animate skill bars on scroll
const skillItems = document.querySelectorAll('.skill-item');

function animateSkills() {
    skillItems.forEach(skill => {
        const rect = skill.getBoundingClientRect();
        if(rect.top < window.innerHeight - 50){
            const level = skill.getAttribute('data-level');
            skill.querySelector('.skill-progress').style.width = level + '%';
        }
    });
}

// Highlight nav link on scroll
const sections = document.querySelectorAll('.section');
const navLinks = document.querySelectorAll('.nav-link');

function highlightNav() {
    let scrollPos = window.scrollY + window.innerHeight / 2;
    sections.forEach((section, index) => {
        if(scrollPos > section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight){
            navLinks.forEach(link => link.classList.remove('active'));
            navLinks[index].classList.add('active');
        }
    });
}

// Scroll reveal animations
function revealOnScroll() {
    const revealElements = document.querySelectorAll('.section, .project-card, .timeline-item');
    revealElements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if(rect.top < window.innerHeight - 50){
            el.style.opacity = 1;
            el.style.transform = 'translateY(0) scale(1)';
        }
    });
}

window.addEventListener('scroll', () => {
    animateSkills();
    highlightNav();
    revealOnScroll();
});

// Initial call
animateSkills();
revealOnScroll();
