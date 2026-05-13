/* =============================================
   Portfolio App — Vanilla JavaScript
   ============================================= */

/* ---------- Navbar scroll effect ---------- */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
        navbar.classList.add('bg-dark/95', 'shadow-lg');
    } else {
        navbar.classList.remove('bg-dark/95', 'shadow-lg');
    }
});

/* ---------- Mobile menu toggle ---------- */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
let menuOpen = false;

function openMenu() {
    menuOpen = true;
    mobileMenu.style.maxHeight = mobileMenu.scrollHeight + 'px';
    mobileMenu.style.opacity = '1';
    hamburger.setAttribute('aria-expanded', 'true');
    hamburger.innerHTML = '<i class="fas fa-times text-xl"></i>';
}

function closeMenu() {
    menuOpen = false;
    mobileMenu.style.maxHeight = '0';
    mobileMenu.style.opacity = '0';
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.innerHTML = '<i class="fas fa-bars text-xl"></i>';
}

hamburger.addEventListener('click', () => {
    menuOpen ? closeMenu() : openMenu();
});

// Close mobile menu on link click
document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', closeMenu);
});

/* ---------- Intersection Observer — reveal on scroll ---------- */
const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.15 }
);

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ---------- Animated stat counters ---------- */
function animateCounter(el, target, suffix = '+') {
    const duration = 1800;
    const start = performance.now();

    function update(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(eased * target);
        el.textContent = current + (progress < 1 ? '' : suffix);
        if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
}

const statsObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.dataset.target, 10);
                animateCounter(el, target, '+');
                statsObserver.unobserve(el);
            }
        });
    },
    { threshold: 0.5 }
);

document.querySelectorAll('.stat-number').forEach(el => statsObserver.observe(el));

/* ---------- Progress bars animation ---------- */
const progressObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.querySelectorAll('.progress-bar-fill').forEach(bar => {
                    const width = bar.dataset.width;
                    // Small delay to let the section fade in first
                    setTimeout(() => {
                        bar.style.width = width + '%';
                    }, 300);
                });
                progressObserver.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.3 }
);

const skillsSection = document.getElementById('skills');
if (skillsSection) progressObserver.observe(skillsSection);

/* ---------- Contact form ---------- */
const form = document.getElementById('contact-form');
const submitBtn = document.getElementById('submit-btn');
const successMsg = document.getElementById('success-msg');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
        // Simple shake animation on empty fields
        [document.getElementById('name'), document.getElementById('email'), document.getElementById('message')].forEach(field => {
            if (!field.value.trim()) {
                field.style.borderColor = '#ef4444';
                field.addEventListener('input', () => { field.style.borderColor = ''; }, { once: true });
            }
        });
        return;
    }

    // Simulate sending
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span>جاري الإرسال...</span> <i class="fas fa-spinner fa-spin"></i>';

    setTimeout(() => {
        submitBtn.innerHTML = '<span>إرسال الرسالة</span> <i class="fas fa-paper-plane"></i>';
        submitBtn.disabled = false;
        successMsg.classList.remove('hidden');
        form.reset();

        setTimeout(() => successMsg.classList.add('hidden'), 5000);
    }, 1500);
});

/* ---------- Active nav link on scroll ---------- */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const activeObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(link => {
                    link.classList.remove('text-accent');
                    if (link.getAttribute('href') === '#' + entry.target.id) {
                        link.classList.add('text-accent');
                    }
                });
            }
        });
    },
    { threshold: 0.4 }
);

sections.forEach(section => activeObserver.observe(section));
