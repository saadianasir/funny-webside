/* ===========================
   FUNNY INTERACTIVE WEBSITE
   "Things That Ruined My Day"
   Script.js - All JS Logic
   =========================== */


/* ===========================
   CUSTOM CURSOR DOT
   =========================== */
const cursorDot = document.querySelector('.cursor-dot');
let dotX = 0;
let dotY = 0;
let dotTargetX = 0;
let dotTargetY = 0;

document.addEventListener('mousemove', (event) => {
    dotTargetX = event.clientX;
    dotTargetY = event.clientY;
});

function updateDotCursor() {
    dotX += (dotTargetX - dotX) * 0.25;
    dotY += (dotTargetY - dotY) * 0.25;
    cursorDot.style.transform = `translate(${dotX - 4}px, ${dotY - 4}px)`;
    requestAnimationFrame(updateDotCursor);
}
updateDotCursor();

// Hover effect on clickable elements
const clickables = document.querySelectorAll(
    'a, button, .btn, .nav-link, .theme-toggle, .social-icon, .disaster-card, .stat-card, .complain-card'
);

clickables.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursorDot.classList.add('hover-clickable');
    });
    el.addEventListener('mouseleave', () => {
        cursorDot.classList.remove('hover-clickable');
    });
});

/* ===========================
   MOUSE GRADIENT EFFECT
   =========================== */
const mouseGradient = document.querySelector('.mouse-gradient');

document.addEventListener('mousemove', (event) => {
    mouseGradient.style.left = event.clientX + 'px';
    mouseGradient.style.top = event.clientY + 'px';
});

/* ===========================
   DARK MODE TOGGLE
   =========================== */
const themeToggle = document.querySelector('.theme-toggle');
const body = document.body;

// Check saved theme preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    body.classList.add('dark-mode');
}

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    localStorage.setItem('theme', body.classList.contains('dark-mode') ? 'dark' : 'light');
});

/* ===========================
   NAVBAR SCROLL EFFECT
   =========================== */
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

/* ===========================
   SMOOTH SCROLL FOR NAV LINKS
   =========================== */
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            const navbarHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = targetSection.offsetTop - navbarHeight;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth',
            });
        }
    });
});

/* ===========================
   SCROLL REVEAL ANIMATIONS
   (Intersection Observer)
   =========================== */
const revealElements = document.querySelectorAll('[data-reveal]');

const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px',
    }
);

revealElements.forEach(el => revealObserver.observe(el));

/* ===========================
   ANIMATED COUNTERS FOR STATISTICS
   =========================== */
const counters = document.querySelectorAll('.counter');
const statBars = document.querySelectorAll('.stat-bar-fill');

const counterObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                animateCounter(counter, target);
                counterObserver.unobserve(counter);
            }
        });
    },
    { threshold: 0.5 }
);

counters.forEach(counter => counterObserver.observe(counter));

// Animate bar fills
const barObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const width = bar.getAttribute('data-width');
                setTimeout(() => {
                    bar.style.width = width + '%';
                }, 300);
                barObserver.unobserve(bar);
            }
        });
    },
    { threshold: 0.3 }
);

statBars.forEach(bar => barObserver.observe(bar));

function animateCounter(element, target) {
    let current = 0;
    const duration = 2000;
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeOut = 1 - Math.pow(1 - progress, 3);
        current = Math.floor(easeOut * target);
        element.textContent = current;
        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            element.textContent = target;
        }
    }

    requestAnimationFrame(update);
}

/* ===========================
   COMPLAINT GENERATOR
   =========================== */
const complaints = [
    "Your charger only works at a 37° angle.",
    "The elevator arrives but is already full.",
    "You typed your password correctly but still failed.",
    "Your favorite show gets \\\"temporarily unavailable.\\\"",
    "The WiFi signal disappears the moment you need it.",
    "You finally understand a meme after it's outdated.",
    "Your phone autocorrects \"yes\" to \"yes.\" (full stop included).",
    "The ketchup packet explodes onto your shirt.",
    "You search for one thing and read ten others.",
    "Your shoelaces untie themselves magically.",
    "You sneeze and everyone looks at you.",
    "The soup is always too hot or too cold.",
    "You forget why you walked into a room.",
    "Your call drops at the most crucial moment.",
    "The printer jams. Always.",
    "You're on time but everyone else is late.",
    "You hit 'reply all' instead of 'reply.'",
    "The song you love is not available in your country.",
    "You find a hair in your perfectly cooked pasta.",
    "Your microwave stopped at exactly 0:01.",
    "You call someone and they don't answer.",
    "The bus leaves the exact second you arrive.",
    "You accidentally like a post from 2019.",
    "Your phone dies right before a charging port.",
    "You save a draft forever and never send it.",
    "You read a book review instead of the book.",
    "You pick the slowest line every time.",
    "Your flight gets delayed by 20 minutes.",
    "You walk into a door frame you've seen a hundred times.",
    "You can't remember a word even though you know it.",
];

let lastComplaintIndex = -1;

const complaintText = document.getElementById('complaintText');
const generateBtn = document.getElementById('generateBtn');

generateBtn.addEventListener('click', () => {
    triggerConfetti();

    let randomIndex;
    do {
        randomIndex = Math.floor(Math.random() * complaints.length);
    } while (randomIndex === lastComplaintIndex && complaints.length > 1);

    lastComplaintIndex = randomIndex;

    complaintText.classList.remove('flash');
    void complaintText.offsetWidth;
    complaintText.textContent = '"' + complaints[randomIndex] + '"';
    complaintText.classList.add('flash');
});

/* ===========================
   CONFETTI EFFECT
   =========================== */
const confettiCanvas = document.getElementById('confettiCanvas');
const ctx = confettiCanvas.getContext('2d');

let confettiParticles = [];
let confettiActive = false;

function resizeConfetti() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
}
resizeConfetti();
window.addEventListener('resize', resizeConfetti);

function triggerConfetti() {
    confettiActive = true;
    confettiParticles = [];

    const emojiColors = ['#FF8A5B', '#7B5CFF', '#4ECDC4', '#FFD6E8', '#FFE66D', '#FF6B6B', '#A8E6CF'];
    const emojis = ['🎉', '😭', '😂', '💥', '😫', '🤦', '🙃', '💥', '✨', '🔥'];

    for (let i = 0; i < 120; i++) {
        const isEmoji = Math.random() > 0.4;
        confettiParticles.push({
            x: Math.random() * confettiCanvas.width,
            y: -20 - Math.random() * 200,
            width: isEmoji ? 24 : Math.random() * 10 + 5,
            height: isEmoji ? 24 : Math.random() * 6 + 3,
            color: isEmoji ? emojis[Math.floor(Math.random() * emojis.length)] : emojiColors[Math.floor(Math.random() * emojiColors.length)],
            rotation: Math.random() * 360,
            rotationSpeed: (Math.random() - 0.5) * 10,
            velocityX: (Math.random() - 0.5) * 4,
            velocityY: Math.random() * 3 + 2,
            gravity: 0.04 + Math.random() * 0.03,
            opacity: 1,
            isEmoji: isEmoji,
            oscillationSpeed: Math.random() * 0.03 + 0.01,
            oscillationDistance: Math.random() * 2 + 1,
            oscillationOffset: Math.random() * Math.PI * 2,
        });
    }
}

function animateConfetti() {
    if (!confettiActive && confettiParticles.length === 0) {
        ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
        requestAnimationFrame(animateConfetti);
        return;
    }

    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

    let activeParticles = 0;

    confettiParticles.forEach((p, index) => {
        if (p.opacity <= 0) return;

        activeParticles++;

        p.velocityY += p.gravity;
        p.x += p.velocityX + Math.sin(p.oscillationOffset + Date.now() * p.oscillationSpeed) * p.oscillationDistance;
        p.y += p.velocityY;
        p.rotation += p.rotationSpeed;

        if (p.y > confettiCanvas.height + 50) {
            p.opacity -= 0.02;
        }

        if (p.opacity > 0) {
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate((p.rotation * Math.PI) / 180);
            ctx.globalAlpha = p.opacity;

            if (p.isEmoji) {
                ctx.font = `${p.width}px "Segoe UI Emoji", "Apple Color Emoji", sans-serif`;
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(p.color, 0, 0);
            } else {
                ctx.fillStyle = p.color;
                ctx.fillRect(-p.width / 2, -p.height / 2, p.width, p.height);
            }

            ctx.restore();
        }
    });

    if (activeParticles === 0) {
        confettiActive = false;
        confettiParticles = [];
    }

    requestAnimationFrame(animateConfetti);
}

animateConfetti();

/* ===========================
   PARALLAX EFFECT FOR HERO
   =========================== */
const hero = document.querySelector('.hero');
const floatingEmojis = document.querySelectorAll('.floating-emoji');

hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    floatingEmojis.forEach((emoji, index) => {
        const speed = (index + 1) * 15;
        const translateX = x * speed;
        const translateY = y * speed;
        emoji.style.transform = `translate(${translateX}px, ${translateY}px)`;
    });
});

/* ===========================
   CARD TILT EFFECT
   =========================== */
document.querySelectorAll('.disaster-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / centerY * -8;
        const rotateY = (x - centerX) / centerX * 8;

        card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    });
});

/* ===========================
   RIPPLE EFFECT ON BUTTONS
   =========================== */
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function (e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple-effect 0.7s ease-out;
            pointer-events: none;
            z-index: -1;
        `;

        this.appendChild(ripple);
        ripple.addEventListener('animationend', () => ripple.remove());
    });
});

// Add ripple keyframes dynamically
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple-effect {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

/* ===========================
   RANDOM BACKGROUND COLOR SHIFT
   (Subtle periodic hue rotation)
   =========================== */
let hueRotation = 0;

function subtleBackgroundShift() {
    hueRotation = (hueRotation + 0.02) % 360;
    const blobs = document.querySelectorAll('.blob');
    blobs.forEach((blob, i) => {
        const offset = i * 30;
        blob.style.filter = `blur(80px) hue-rotate(${offset}deg)`;
    });
    requestAnimationFrame(subtleBackgroundShift);
}

if (!window.matchMedia('(hover: none)').matches) {
    // Only run on desktop
    subtleBackgroundShift();
}

/* ===========================
   INITIAL LOAD ANIMATION
   =========================== */
window.addEventListener('DOMContentLoaded', () => {
    // Trigger initial reveal for hero elements
    document.querySelectorAll('.hero [data-reveal]').forEach(el => {
        if (!el.dataset.manual) {
            // Auto-reveal hero elements immediately with no scroll
            setTimeout(() => {
                el.classList.add('revealed');
            }, 200);
        }
    });

    // Ensure hero content is visible
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.style.opacity = '0';
        heroContent.style.transform = 'translateY(30px)';
        heroContent.style.transition = 'opacity 1s ease, transform 1s ease';
        setTimeout(() => {
            heroContent.style.opacity = '1';
            heroContent.style.transform = 'translateY(0)';
        }, 100);
    }
});

/* ===========================
   KEYBOARD ACCESSIBILITY HINT
   =========================== */
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
});
