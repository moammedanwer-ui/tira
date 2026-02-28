// --- Page Transition Logic ---
window.addEventListener('load', () => {
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 600); // Cinematic entry reveal
});

// --- Kinetic Smooth Scroll (Lenis) ---
const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

let lenis;
if (!isMobile) {
    lenis = new Lenis({
        duration: 2.2, // Ultra-premium weighted feel
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 0.9,
        touchMultiplier: 1.2,
        infinite: false,
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Anchor Link Smooth Scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                lenis.scrollTo(target, {
                    offset: -120,
                    immediate: false,
                    duration: 2.5,
                    easing: (t) => t === 1 ? 1 : 1 - Math.pow(2, -10 * t)
                });
            }
        });
    });
}

// --- Navigation Scroll Handling ---
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.nav-horizontal');
    if (navbar) {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
}, { passive: true });

// --- ScrollReveal Animations (Strict Fluidity) ---
const sr = ScrollReveal({
    origin: 'bottom',
    distance: '30px', /* Minimal distance for "glide" effect */
    duration: 1800, /* Long, sophisticated duration */
    delay: 400,
    easing: 'cubic-bezier(0.2, 0, 0.2, 1)',
    reset: false,
    viewFactor: 0.05
});

// Staggered Boutique reveals
sr.reveal('.hero-title-giant', { delay: 600 });
sr.reveal('.hero-location-pin', { delay: 900 });

sr.reveal('.brand-logo-small', { delay: 200, scale: 0.95, distance: '0px' });
sr.reveal('.section-headline', { delay: 400 });
sr.reveal('.brand-statement', { delay: 600 });

sr.reveal('.feature-card-boutique', { interval: 350, distance: '20px' });
sr.reveal('.category-card-editorial', { interval: 300, distance: '40px', scale: 0.98 });
sr.reveal('.gallery-frame-rounded', { interval: 250, scale: 0.99, distance: '20px' });
sr.reveal('.footer-boutique > *', { interval: 200 });

// --- CTA Magnet Effect ---
const ctaBtn = document.querySelector('.order-now-text');
if (ctaBtn && !isMobile) {
    ctaBtn.addEventListener('mousemove', (e) => {
        const rect = ctaBtn.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const deltaX = (e.clientX - centerX) * 0.3;
        const deltaY = (e.clientY - centerY) * 0.3;
        ctaBtn.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
    });

    ctaBtn.addEventListener('mouseleave', () => {
        ctaBtn.style.transform = 'translate(0, 0)';
    });
}


// --- Navigation Drawer Logic ---
const mobileMenuTrigger = document.getElementById('mobile-menu');
const navDrawer = document.getElementById('nav-drawer');
const drawerOverlay = document.getElementById('drawer-overlay');
const drawerClose = document.getElementById('drawer-close');
const dropdownToggles = document.querySelectorAll('.drawer-dropdown-toggle');

function openDrawer() {
    navDrawer.classList.add('active');
    drawerOverlay.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scroll
    if (lenis) lenis.stop(); // Stop Lenis smooth scroll
}

function closeDrawer() {
    navDrawer.classList.remove('active');
    drawerOverlay.classList.remove('active');
    document.body.style.overflow = ''; // Restore background scroll
    if (lenis) lenis.start(); // Restart Lenis smooth scroll
}

if (mobileMenuTrigger) {
    mobileMenuTrigger.addEventListener('click', openDrawer);
}

if (drawerClose) {
    drawerClose.addEventListener('click', closeDrawer);
}

if (drawerOverlay) {
    drawerOverlay.addEventListener('click', closeDrawer);
}

// Dropdown Toggle Logic
dropdownToggles.forEach(toggle => {
    toggle.addEventListener('click', () => {
        const parent = toggle.closest('.has-dropdown');
        parent.classList.toggle('active');
    });
});

// Close drawer on link click
document.querySelectorAll('.drawer-link, .drawer-sub-link').forEach(link => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href && href.startsWith('#')) {
            closeDrawer();
        }
        // External links will proceed naturally
    });
});

// --- Find Your Ideal Shawl Modal Logic ---
const sizeModal = document.getElementById('size-modal');
const sizeForm = document.getElementById('size-form');

function openSizeModal() {
    if (sizeModal) {
        sizeModal.style.display = 'flex';
        setTimeout(() => {
            sizeModal.classList.add('active');
        }, 10);
        document.body.style.overflow = 'hidden';
        if (lenis) lenis.stop();
    }
}

function closeSizeModal() {
    if (sizeModal) {
        sizeModal.classList.remove('active');
        setTimeout(() => {
            sizeModal.style.display = 'none';
        }, 500);
        document.body.style.overflow = '';
        if (lenis) lenis.start();
    }
}

// Close modal on escape key
window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && sizeModal && sizeModal.classList.contains('active')) {
        closeSizeModal();
    }
});

// Close modal on clicking outside content
if (sizeModal) {
    sizeModal.addEventListener('click', (e) => {
        if (e.target === sizeModal) {
            closeSizeModal();
        }
    });
}

// Sizing Engine & WhatsApp Hook
if (sizeForm) {
    sizeForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const height = parseInt(document.getElementById('height').value);
        const weight = parseInt(document.getElementById('weight').value);

        let calculatedSize = "";

        // Sizing Logic Engine
        if (weight < 60) {
            calculatedSize = (height < 175) ? "S" : "M";
        } else if (weight >= 60 && weight < 75) {
            calculatedSize = (height < 160) ? "S" : (height < 175 ? "M" : "L");
        } else if (weight >= 75 && weight < 90) {
            calculatedSize = (height < 160) ? "M" : (height < 175 ? "L" : "XL");
        } else {
            calculatedSize = (height < 160) ? "L" : (height < 175 ? "XL" : "XXL");
        }

        // WhatsApp Message Construction
        const phoneNumber = "+96894441554";
        const message = `مرحباً طراز، أود الحصول على استشارة لاختيار الشال المناسب بناءً على بياناتي:

الطول: ${height} سم
الوزن: ${weight} كجم

المقاس المقترح: ${calculatedSize}
أرجو تزويدي بالخيارات المتوفرة لهذه القياسات.`;

        const whatsappUrl = `https://wa.me/${phoneNumber.replace('+', '')}?text=${encodeURIComponent(message)}`;

        // Redirect to WhatsApp
        window.open(whatsappUrl, '_blank');

        // Optional: Close modal after submission
        closeSizeModal();
    });
}
