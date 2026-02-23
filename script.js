/* ============================================================
   DEVELOPER PORTFOLIO — JAVASCRIPT
   ============================================================
   All interactivity for the portfolio template.
   No dependencies. Vanilla JS only.
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    /* ──────────────────────────────────────────────────────────
       PRELOADER — remove after page loads
       ────────────────────────────────────────────────────────── */
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.classList.add('hidden');
        }, 400);
    });

    /* ──────────────────────────────────────────────────────────
       SCROLL PROGRESS BAR
       ────────────────────────────────────────────────────────── */
    const scrollProgress = document.getElementById('scroll-progress');

    function updateScrollProgress() {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        scrollProgress.style.width = percent + '%';
    }

    /* ──────────────────────────────────────────────────────────
       NAVBAR — shrink on scroll + active link
       ────────────────────────────────────────────────────────── */
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-links a');
    const sections = document.querySelectorAll('.section[id]');

    function handleNavbar() {
        // Shrink effect
        navbar.classList.toggle('scrolled', window.scrollY > 50);

        // Active link highlighting based on scroll position
        let current = '';
        sections.forEach((section) => {
            const sectionTop = section.offsetTop - 120;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach((link) => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    }

    /* ──────────────────────────────────────────────────────────
       COMBINED SCROLL HANDLER (performance)
       ────────────────────────────────────────────────────────── */
    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                updateScrollProgress();
                handleNavbar();
                handleBackToTop();
                ticking = false;
            });
            ticking = true;
        }
    });

    /* ──────────────────────────────────────────────────────────
       MOBILE HAMBURGER MENU
       ────────────────────────────────────────────────────────── */
    const hamburger = document.getElementById('hamburger');
    const navLinksContainer = document.getElementById('nav-links');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinksContainer.classList.toggle('open');
        const isOpen = navLinksContainer.classList.contains('open');
        hamburger.setAttribute('aria-expanded', isOpen);
    });

    // Close mobile menu when a link is clicked
    navLinksContainer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinksContainer.classList.remove('open');
            hamburger.setAttribute('aria-expanded', 'false');
        });
    });

    /* ──────────────────────────────────────────────────────────
       TYPING ANIMATION
       ────────────────────────────────────────────────────────── */
    const typingElement = document.getElementById('typing-text');

    // ✏️ Edit these strings to change the typing animation
    const typingStrings = [
        'Full-Stack Developer',
        'UI/UX Enthusiast',
        'Open Source Contributor',
        'Problem Solver',
        'Tech Writer',
    ];

    let stringIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingSpeed = 80;
    const deletingSpeed = 40;
    const pauseBetween = 2000;

    function typeText() {
        const currentString = typingStrings[stringIndex];

        if (isDeleting) {
            typingElement.textContent = currentString.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingElement.textContent = currentString.substring(0, charIndex + 1);
            charIndex++;
        }

        let delay = isDeleting ? deletingSpeed : typingSpeed;

        if (!isDeleting && charIndex === currentString.length) {
            delay = pauseBetween;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            stringIndex = (stringIndex + 1) % typingStrings.length;
            delay = 300;
        }

        setTimeout(typeText, delay);
    }

    typeText();

    /* ──────────────────────────────────────────────────────────
       INTERSECTION OBSERVER — Scroll Reveal Animations
       ────────────────────────────────────────────────────────── */
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    // Unobserve after animation fires (performance)
                    revealObserver.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.15,
            rootMargin: '0px 0px -40px 0px',
        }
    );

    revealElements.forEach((el) => revealObserver.observe(el));

    /* ──────────────────────────────────────────────────────────
       SKILL BARS — animate on scroll into view
       ────────────────────────────────────────────────────────── */
    const skillBars = document.querySelectorAll('.skill-bar-fill');

    const skillObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const percent = entry.target.getAttribute('data-percent');
                    entry.target.style.width = percent + '%';
                    skillObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.3 }
    );

    skillBars.forEach((bar) => skillObserver.observe(bar));

    /* ──────────────────────────────────────────────────────────
       PROJECT MODAL
       ────────────────────────────────────────────────────────── */
    const modalOverlay = document.getElementById('project-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalTags = document.getElementById('modal-tags');
    const modalDescription = document.getElementById('modal-description');
    const modalGithub = document.getElementById('modal-github');
    const modalDemo = document.getElementById('modal-demo');
    const modalThumbnail = document.getElementById('modal-thumbnail');
    const modalClose = document.getElementById('modal-close');

    // Open modal when clicking a project card
    document.querySelectorAll('.project-card').forEach((card) => {
        card.addEventListener('click', (e) => {
            // Don't open modal if clicking a link directly
            if (e.target.closest('.project-link')) return;

            modalTitle.textContent = card.dataset.modalTitle;
            modalDescription.textContent = card.dataset.modalDescription;
            modalGithub.href = card.dataset.modalGithub;
            modalDemo.href = card.dataset.modalDemo;
            modalThumbnail.textContent = card.dataset.modalEmoji || '🚀';

            // Build tags
            modalTags.innerHTML = '';
            const tags = card.dataset.modalTags.split(',').map((t) => t.trim());
            tags.forEach((tag) => {
                const span = document.createElement('span');
                span.className = 'project-tag';
                span.textContent = tag;
                modalTags.appendChild(span);
            });

            modalOverlay.classList.add('open');
            document.body.style.overflow = 'hidden';
        });
    });

    // Close modal
    function closeModal() {
        modalOverlay.classList.remove('open');
        document.body.style.overflow = '';
    }

    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    /* ──────────────────────────────────────────────────────────
       CONTACT FORM VALIDATION
       ────────────────────────────────────────────────────────── */
    const contactForm = document.getElementById('contact-form');
    const formSuccess = document.getElementById('form-success');

    /**
     * Validates a single field.
     * @param {HTMLElement} input - The input element
     * @param {HTMLElement} errorEl - The error message element
     * @param {Function} validator - Returns true if valid
     * @returns {boolean}
     */
    function validateField(input, errorEl, validator) {
        const isValid = validator(input.value.trim());
        input.classList.toggle('error', !isValid);
        errorEl.classList.toggle('visible', !isValid);
        return isValid;
    }

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const subjectInput = document.getElementById('subject');
        const messageInput = document.getElementById('message');

        const validations = [
            validateField(nameInput, document.getElementById('name-error'), (v) => v.length >= 2),
            validateField(emailInput, document.getElementById('email-error'), (v) =>
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
            ),
            validateField(subjectInput, document.getElementById('subject-error'), (v) => v.length >= 2),
            validateField(messageInput, document.getElementById('message-error'), (v) => v.length >= 10),
        ];

        if (validations.every(Boolean)) {
            // All fields pass — show success animation
            // In production, replace this with your form submission logic
            // e.g. fetch('/api/contact', { method: 'POST', body: ... })
            contactForm.querySelectorAll('.form-group, .btn').forEach((el) => {
                el.style.display = 'none';
            });
            formSuccess.classList.add('visible');

            // Reset form after 4s
            setTimeout(() => {
                contactForm.reset();
                contactForm.querySelectorAll('.form-group, .btn').forEach((el) => {
                    el.style.display = '';
                });
                formSuccess.classList.remove('visible');
            }, 4000);
        }
    });

    // Clear error on input
    contactForm.querySelectorAll('.form-input, .form-textarea').forEach((input) => {
        input.addEventListener('input', () => {
            input.classList.remove('error');
            const errorEl = input.parentElement.querySelector('.form-error');
            if (errorEl) errorEl.classList.remove('visible');
        });
    });

    /* ──────────────────────────────────────────────────────────
       DARK / LIGHT THEME TOGGLE
       ────────────────────────────────────────────────────────── */
    const themeToggle = document.getElementById('theme-toggle');
    const savedTheme = localStorage.getItem('portfolio-theme');

    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
        themeToggle.textContent = '☀️';
    }

    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        const isLight = document.body.classList.contains('light-mode');
        themeToggle.textContent = isLight ? '☀️' : '🌙';
        localStorage.setItem('portfolio-theme', isLight ? 'light' : 'dark');
    });

    /* ──────────────────────────────────────────────────────────
       COLOR SWITCHER — change accent hue
       ────────────────────────────────────────────────────────── */
    const colorToggle = document.getElementById('color-toggle');
    const colorOptions = document.getElementById('color-options');
    const colorSwatches = document.querySelectorAll('.color-swatch');
    const savedColor = localStorage.getItem('portfolio-accent-hue');

    if (savedColor) {
        document.documentElement.style.setProperty('--accent-h', savedColor);
        colorSwatches.forEach((s) => {
            s.classList.toggle('active', s.dataset.hue === savedColor);
        });
    }

    colorToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        colorOptions.classList.toggle('open');
    });

    colorSwatches.forEach((swatch) => {
        swatch.addEventListener('click', () => {
            const hue = swatch.dataset.hue;
            document.documentElement.style.setProperty('--accent-h', hue);
            localStorage.setItem('portfolio-accent-hue', hue);
            colorSwatches.forEach((s) => s.classList.remove('active'));
            swatch.classList.add('active');
            colorOptions.classList.remove('open');
        });
    });

    // Close color picker when clicking outside
    document.addEventListener('click', () => {
        colorOptions.classList.remove('open');
    });

    /* ──────────────────────────────────────────────────────────
       BACK TO TOP BUTTON
       ────────────────────────────────────────────────────────── */
    const backToTop = document.getElementById('back-to-top');

    function handleBackToTop() {
        backToTop.classList.toggle('visible', window.scrollY > 500);
    }

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    /* ──────────────────────────────────────────────────────────
       SUBTLE PARALLAX — background orbs shift on scroll
       ────────────────────────────────────────────────────────── */
    const orbs = document.querySelectorAll('.bg-orb');

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        orbs.forEach((orb, i) => {
            const speed = (i + 1) * 0.03;
            orb.style.transform = `translateY(${scrollY * speed}px)`;
        });
    });

    /* ──────────────────────────────────────────────────────────
       INITIAL CALLS
       ────────────────────────────────────────────────────────── */
    updateScrollProgress();
    handleNavbar();
    handleBackToTop();
});
