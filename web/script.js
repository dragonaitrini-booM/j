function initAllAnimations() {
    init3DTilt();
    initMagneticButtons();
    initScrollReveal();
}

function init3DTilt() {
    const cards = document.querySelectorAll('.card-3d');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left, y = e.clientY - rect.top;
            const centerX = rect.width / 2, centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -10;
            const rotateY = ((x - centerX) / centerX) * 10;
            card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale(1.05)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
        });
    });
}

function initMagneticButtons() {
    const buttons = document.querySelectorAll('.magnetic-button');
    buttons.forEach(button => {
        button.addEventListener('mousemove', (e) => {
            const rect = button.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            button.style.setProperty('--mouse-x', `${(x * 0.3).toFixed(2)}px`);
            button.style.setProperty('--mouse-y', `${(y * 0.3).toFixed(2)}px`);
        });
        button.addEventListener('mouseleave', () => {
            button.style.setProperty('--mouse-x', '0px');
            button.style.setProperty('--mouse-y', '0px');
        });
    });
}

function initScrollReveal() {
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('in-view');
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -100px 0px' });
    document.querySelectorAll('.reveal-card, .fade-up').forEach(el => observer.observe(el));
}

document.addEventListener('DOMContentLoaded', initAllAnimations);
