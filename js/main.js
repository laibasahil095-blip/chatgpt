document.addEventListener("DOMContentLoaded", () => {
    // We intentionally delay some initializations so the components.js has time to inject HTML.
    // A more robust approach for production would be combining them or using Promises,
    // but for our static build, a small timeout ensures elements exist.
    setTimeout(() => {
        initMobileMenu();
        initStickyHeader();
        initScrollReveals();
        // Initialize Active Nav Links
        initActiveNav();
    }, 100);
});

// PWA Service Worker Registration
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js')
            .then(reg => console.log('Service Worker registered'))
            .catch(err => console.log('Service Worker registration failed', err));
    });
}

function initMobileMenu() {
    const mobileBtn = document.getElementById('mobile-btn');
    const mainNav = document.getElementById('main-nav');
    const navOverlay = document.getElementById('nav-overlay');

    if (mobileBtn && mainNav && navOverlay) {
        mobileBtn.addEventListener('click', () => {
            mainNav.classList.toggle('show');
            navOverlay.classList.toggle('show');
        });

        navOverlay.addEventListener('click', () => {
            mainNav.classList.remove('show');
            navOverlay.classList.remove('show');
        });
    }

    // Handle mobile dropdowns
    const dropdowns = document.querySelectorAll('.dropdown');
    dropdowns.forEach(dropdown => {
        dropdown.addEventListener('click', function (e) {
            if (window.innerWidth <= 768) {
                // If clicking the link itself and it has a menu
                if (e.target.tagName.toLowerCase() === 'a' && e.target.nextElementSibling) {
                    e.preventDefault();
                    this.classList.toggle('active');
                }
            }
        });
    });
}

function initStickyHeader() {
    const header = document.querySelector('.site-header');
    if (!header) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

function initScrollReveals() {
    const reveals = document.querySelectorAll('.reveal');
    if (reveals.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: Stop observing once revealed
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15, // Trigger when 15% visible
        rootMargin: "0px 0px -50px 0px"
    });

    reveals.forEach(reveal => {
        observer.observe(reveal);
    });
}

function setActiveNavLink() {
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.main-nav a');

    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref && linkHref.includes(currentPath)) {
            // Remove active from all first (just in case)
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            // If it's a dropdown item, optionally highlight the parent
            const parentDropdown = link.closest('.dropdown');
            if (parentDropdown) {
                const parentLink = parentDropdown.querySelector('a');
                if (parentLink) parentLink.classList.add('active');
            }
        }
    });
}
