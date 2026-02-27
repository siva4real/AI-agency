/* =============================================
   NEXUS AI — JAVASCRIPT
   Handles: bars animation, nav scroll,
   mobile menu, scroll reveal, form submit
   ============================================= */

// ---- HERO BARS ANIMATION ----
(function createBars() {
    const container = document.querySelector('.bars-container');
    if (!container) return;

    const colors = [
        '#5B4FD4', '#7B6FE4', '#9C8FF4',
        '#C850C0', '#F64F8B', '#FF6B6B',
        '#FF8E53', '#FFB347', '#F4D03F',
        '#C4E54A', '#A0D468', '#6ECB63',
        '#3EC9A7', '#2BBCD4', '#4A90D9',
        '#6FA8DC', '#8E8E8E', '#B0B0A0',
        '#1A1A18', '#1A1A18', '#1A1A18',
        '#1A1A18', '#B0B0A0', '#8E8E8E',
    ];

    const totalBars = 54;

    for (let i = 0; i < totalBars; i++) {
        const bar = document.createElement('div');
        const baseH = 20 + Math.random() * 60;
        bar.style.cssText = `
      width: 10px;
      height: ${baseH}px;
      border-radius: 3px 3px 0 0;
      background: ${colors[i % colors.length]};
      flex-shrink: 0;
      transition: height 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
    `;
        container.appendChild(bar);

        // animate bars rhythmically
        setInterval(() => {
            const newH = 14 + Math.random() * 66;
            bar.style.height = newH + 'px';
        }, 800 + Math.random() * 1200);
    }
})();

// ---- NAV SCROLL BEHAVIOUR ----
(function navScroll() {
    const nav = document.getElementById('nav');
    if (!nav) return;
    window.addEventListener('scroll', () => {
        nav.classList.toggle('scrolled', window.scrollY > 20);
    }, { passive: true });
})();

// ---- MOBILE MENU ----
(function mobileMenu() {
    const btn = document.getElementById('hamburger');
    const menu = document.getElementById('mobile-menu');
    if (!btn || !menu) return;

    btn.addEventListener('click', () => {
        const open = menu.classList.toggle('open');
        btn.setAttribute('aria-expanded', open);
        // animate spans to X
        const [top, bot] = btn.querySelectorAll('span');
        if (open) {
            top.style.transform = 'translateY(6.5px) rotate(45deg)';
            bot.style.transform = 'translateY(-6.5px) rotate(-45deg)';
        } else {
            top.style.transform = '';
            bot.style.transform = '';
        }
    });

    // close on link click
    menu.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => {
            menu.classList.remove('open');
            btn.querySelectorAll('span').forEach(s => s.style.transform = '');
        });
    });
})();

// ---- SCROLL REVEAL ----
(function scrollReveal() {
    const targets = document.querySelectorAll(
        '.hero-content, .hero-visual, .hero-badge, ' +
        '.section-label, .section-headline, .section-sub, ' +
        '.service-card, .process-item, .testimonial-card, ' +
        '.stat-item, .contact-inner, .contact-form'
    );

    targets.forEach((el, i) => {
        el.classList.add('reveal');
        // stagger children in grids
        const delay = (i % 4) * 80;
        el.style.transitionDelay = delay + 'ms';
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

    targets.forEach(el => observer.observe(el));
})();

// ---- CONTACT FORM ----
(function contactForm() {
    const form = document.getElementById('contact-form');
    const successMsg = document.getElementById('form-success');
    const submitBtn = document.getElementById('submit-btn');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        // Simulate sending
        submitBtn.textContent = 'Sending…';
        submitBtn.disabled = true;

        setTimeout(() => {
            submitBtn.style.display = 'none';
            successMsg.style.display = 'block';
            form.reset();
        }, 1200);
    });
})();

// ---- SMOOTH ACTIVE NAV LINKS ----
(function activeNav() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.footer-nav a, .mobile-menu a');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(link => {
                    link.style.fontWeight = link.getAttribute('href') === '#' + entry.target.id ? '600' : '';
                });
            }
        });
    }, { threshold: 0.4 });

    sections.forEach(s => observer.observe(s));
})();
