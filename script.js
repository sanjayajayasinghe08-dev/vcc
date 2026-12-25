/* ==========================================================================
   R/Balangoda Vidyaloka Central College - site interactions
   ========================================================================== */
(function () {
    'use strict';

    const header = document.querySelector('.site-header');
    const headerContent = header.querySelector('.header-content');
    const nav = header.querySelector('.main-navigation');

    /* ---------- Mobile navigation ---------- */
    const navToggle = document.createElement('button');
    navToggle.type = 'button';
    navToggle.className = 'nav-toggle';
    navToggle.innerHTML = '<i class="fas fa-bars" aria-hidden="true"></i>';
    navToggle.setAttribute('aria-controls', nav.id);
    headerContent.insertBefore(navToggle, nav);
    header.classList.add('has-nav-toggle');

    const isMenuOpen = () => header.classList.contains('nav-open');

    function setMenu(open) {
        header.classList.toggle('nav-open', open);
        navToggle.setAttribute('aria-expanded', String(open));
        navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        navToggle.firstElementChild.className = open ? 'fas fa-times' : 'fas fa-bars';
    }

    setMenu(false);
    navToggle.addEventListener('click', () => setMenu(!isMenuOpen()));

    // Close the menu with the Escape key, a tap outside it, or a switch to a wide screen
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && isMenuOpen()) {
            setMenu(false);
            navToggle.focus();
        }
    });

    document.addEventListener('click', (event) => {
        if (isMenuOpen() && !header.contains(event.target)) {
            setMenu(false);
        }
    });

    window.matchMedia('(max-width: 768px)').addEventListener('change', () => setMenu(false));

    /* ---------- Smooth scrolling ---------- */
    // Leaves room for the sticky header so section headings are not hidden under it
    function updateScrollOffset() {
        if (isMenuOpen()) return;

        const isSticky = getComputedStyle(header).position === 'sticky';
        const offset = isSticky ? header.offsetHeight : 0;
        document.documentElement.style.setProperty('--header-offset', `${offset}px`);
    }

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', (event) => {
            event.preventDefault();

            const href = anchor.getAttribute('href');
            if (href === '#') return; // Placeholder link: nothing to scroll to yet

            const target = document.querySelector(href);
            if (!target) return;

            setMenu(false);
            updateScrollOffset();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });

    updateScrollOffset();
    window.addEventListener('load', updateScrollOffset);
    window.addEventListener('resize', updateScrollOffset);

    /* ---------- Fade-in on scroll ---------- */
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;

                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

        document.querySelectorAll('section').forEach((section) => observer.observe(section));
    }

    /* ---------- Contact form ---------- */
    const contactForm = document.querySelector('.contact-form form');

    if (contactForm) {
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault();
            // NOTE: the message is not sent anywhere yet. Connect a form service or backend here.
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
        });
    }
})();
