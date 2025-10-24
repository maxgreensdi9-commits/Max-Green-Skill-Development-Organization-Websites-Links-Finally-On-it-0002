const els = document.querySelectorAll('.reveal-up, .reveal-fade');
const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('visible');
            io.unobserve(e.target);
        }
    });
}, { threshold: 0.2 });
els.forEach(el => io.observe(el));