// Mobile navigation toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

const setMenuOpen = (open) => {
    hamburger?.classList.toggle('active', open);
    navMenu?.classList.toggle('active', open);
    hamburger?.setAttribute('aria-expanded', String(open));
};

hamburger?.addEventListener('click', () => {
    setMenuOpen(!navMenu.classList.contains('active'));
});

document.querySelectorAll('.nav-link').forEach(link =>
    link.addEventListener('click', () => setMenuOpen(false))
);

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setMenuOpen(false);
});

// Navbar shadow on scroll
const navbar = document.querySelector('.navbar');
let ticking = false;

window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
        navbar?.classList.toggle('scrolled', window.scrollY > 50);
        ticking = false;
    });
}, { passive: true });

// Footer year
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// BibTeX toggle and copy
document.querySelectorAll('.bibtex-toggle').forEach(btn => {
    const box = document.getElementById(btn.getAttribute('aria-controls'));
    if (!box) return;

    btn.addEventListener('click', () => {
        const open = box.hidden;
        box.hidden = !open;
        btn.setAttribute('aria-expanded', String(open));
    });

    const copy = box.querySelector('.bibtex-copy');
    copy?.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(box.querySelector('code').textContent);
            copy.textContent = 'Copied!';
        } catch {
            copy.textContent = 'Copy failed';
        }
        setTimeout(() => { copy.textContent = 'Copy'; }, 2000);
    });
});
