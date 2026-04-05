// ===== Language System =====
const langState = { current: 'ru' };

const typewriterWords = {
    ru: ['Go-разработчик', 'Backend Engineer', 'Билдер сервисов', 'Problem Solver'],
    en: ['Go Developer', 'Backend Engineer', 'Service Builder', 'Problem Solver'],
};

function switchLanguage(lang) {
    langState.current = lang;
    document.documentElement.setAttribute('data-lang', lang);
    document.getElementById('langToggle').textContent = lang === 'ru' ? 'EN' : 'RU';

    document.querySelectorAll('[data-ru][data-en]').forEach((el) => {
        el.innerHTML = el.getAttribute(`data-${lang}`);
    });
}

document.getElementById('langToggle').addEventListener('click', () => {
    switchLanguage(langState.current === 'ru' ? 'en' : 'ru');
});

// ===== Theme Toggle =====
const themeToggle = document.getElementById('themeToggle');
let currentTheme = localStorage.getItem('theme') || 'dark';

function applyTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    themeToggle.innerHTML = theme === 'dark' ? '&#9790;' : '&#9728;';
    localStorage.setItem('theme', theme);
}

applyTheme(currentTheme);

themeToggle.addEventListener('click', () => {
    applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
});

// ===== Preloader =====
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    setTimeout(() => {
        preloader.classList.add('hidden');
    }, 1400);
});

// ===== Burger Menu =====
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');

burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    mobileMenu.classList.toggle('open');
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
});

// Close mobile menu on link click
document.querySelectorAll('.mobile-link').forEach((link) => {
    link.addEventListener('click', () => {
        burger.classList.remove('active');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
    });
});

// ===== Cursor Glow =====
const cursorGlow = document.getElementById('cursorGlow');
document.addEventListener('mousemove', (e) => {
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top = e.clientY + 'px';
});

// ===== Nav Scroll =====
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
});

// ===== Reveal on Scroll =====
const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) entry.target.classList.add('visible');
        });
    },
    { threshold: 0.08, rootMargin: '0px 0px -60px 0px' }
);
document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// Observe marquees separately
document.querySelectorAll('.marquee, .quote-marquee').forEach((el) => revealObserver.observe(el));

// ===== Smooth Parallax Sections =====
const parallaxSections = document.querySelectorAll('.section');
function updateParallax() {
    const vh = window.innerHeight;
    parallaxSections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        const progress = (vh - rect.top) / (vh + rect.height);
        if (progress > 0 && progress < 1) {
            const shift = (progress - 0.5) * 12;
            sec.style.setProperty('--parallax', shift + 'px');
        }
    });
}
window.addEventListener('scroll', updateParallax, { passive: true });

// ===== Animated Counters =====
const counterObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.5 }
);
document.querySelectorAll('.stat-number[data-count]').forEach((c) => counterObserver.observe(c));

function animateCounter(el) {
    const target = parseInt(el.dataset.count, 10);
    const duration = 1400;
    const start = performance.now();
    (function update(now) {
        const p = Math.min((now - start) / duration, 1);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(update);
    })(start);
}

// ===== Smooth Scroll =====
document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
        e.preventDefault();
        const t = document.querySelector(a.getAttribute('href'));
        if (t) {
            window.scrollTo({
                top: t.getBoundingClientRect().top + window.scrollY - 80,
                behavior: 'smooth',
            });
        }
    });
});

// ===== Magnetic Hover =====
document.querySelectorAll('.stat-card, .idea-card, .lifestyle-card, .reading-card').forEach((el) => {
    el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        el.style.transform = `translateY(-3px) perspective(800px) rotateX(${-y / 30}deg) rotateY(${x / 30}deg)`;
    });
    el.addEventListener('mouseleave', () => {
        el.style.transform = '';
    });
});

// ===== Parallax Orbs =====
const orbs = document.querySelectorAll('.hero-orb');
window.addEventListener('scroll', () => {
    const sy = window.scrollY;
    orbs.forEach((orb, i) => {
        orb.style.transform = `translateY(${sy * (0.08 + i * 0.04)}px)`;
    });
});

// ===== Active Nav =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach((s) => {
        if (window.scrollY >= s.offsetTop - 200) current = s.getAttribute('id');
    });
    navLinks.forEach((l) => {
        l.style.color = l.getAttribute('href') === '#' + current ? 'var(--text)' : '';
    });
});

// ===== Typewriter =====
const typewriterEl = document.getElementById('typewriter');
let wordIdx = 0;
let charIdx = 0;
let isDeleting = false;
let typeDelay = 100;

function typewrite() {
    const words = typewriterWords[langState.current];
    const current = words[wordIdx % words.length];

    if (isDeleting) {
        charIdx--;
        typewriterEl.textContent = current.substring(0, charIdx);
        typeDelay = 40;
    } else {
        charIdx++;
        typewriterEl.textContent = current.substring(0, charIdx);
        typeDelay = 80;
    }

    if (!isDeleting && charIdx === current.length) {
        typeDelay = 2200;
        isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
        isDeleting = false;
        wordIdx++;
        typeDelay = 350;
    }

    setTimeout(typewrite, typeDelay);
}

setTimeout(typewrite, 1600);

// ===== Konami Code → Snake Game =====
(function () {
    const konamiSequence = [
        'ArrowUp','ArrowUp','ArrowDown','ArrowDown',
        'ArrowLeft','ArrowRight','ArrowLeft','ArrowRight',
        'b','a',
    ];
    let konamiIndex = 0;

    document.addEventListener('keydown', (e) => {
        if (document.getElementById('snakeOverlay')) return;
        if (e.key === konamiSequence[konamiIndex]) {
            konamiIndex++;
            if (konamiIndex === konamiSequence.length) {
                konamiIndex = 0;
                launchSnake();
            }
        } else {
            konamiIndex = 0;
        }
    });

    function launchSnake() {
        // Overlay
        const overlay = document.createElement('div');
        overlay.id = 'snakeOverlay';
        Object.assign(overlay.style, {
            position: 'fixed', inset: '0', zIndex: '10000',
            background: 'rgba(0,0,0,0.92)', display: 'flex',
            flexDirection: 'column', alignItems: 'center',
            justifyContent: 'center', fontFamily: 'Inter, sans-serif',
            backdropFilter: 'blur(10px)',
        });

        // UI
        overlay.innerHTML = `
            <div style="text-align:center;margin-bottom:20px;">
                <div style="font-size:12px;color:rgba(255,255,255,0.3);text-transform:uppercase;letter-spacing:0.12em;margin-bottom:8px;">Easter Egg Unlocked</div>
                <div style="font-size:28px;font-weight:800;background:linear-gradient(135deg,#6366f1,#8b5cf6,#ec4899);-webkit-background-clip:text;-webkit-text-fill-color:transparent;">Snake Game</div>
                <div id="snakeScore" style="font-size:14px;color:rgba(255,255,255,0.5);margin-top:8px;">Score: 0</div>
            </div>
            <canvas id="snakeCanvas" width="400" height="400" style="border-radius:12px;border:1px solid rgba(255,255,255,0.08);background:#0a0a0a;"></canvas>
            <div style="margin-top:16px;display:flex;gap:12px;align-items:center;">
                <span style="font-size:12px;color:rgba(255,255,255,0.25);">WASD / Arrows</span>
                <button id="snakeClose" style="padding:8px 20px;border-radius:100px;border:1px solid rgba(255,255,255,0.1);background:transparent;color:rgba(255,255,255,0.5);font-family:inherit;font-size:13px;cursor:pointer;">ESC — Close</button>
            </div>
        `;
        document.body.appendChild(overlay);
        document.body.style.overflow = 'hidden';

        const canvas = document.getElementById('snakeCanvas');
        const ctx = canvas.getContext('2d');
        const scoreEl = document.getElementById('snakeScore');
        const CELL = 20;
        const COLS = canvas.width / CELL;
        const ROWS = canvas.height / CELL;

        let snake = [{ x: 10, y: 10 }];
        let dir = { x: 1, y: 0 };
        let nextDir = { x: 1, y: 0 };
        let food = spawnFood();
        let score = 0;
        let speed = 130;
        let gameOver = false;
        let loop;

        function spawnFood() {
            let pos;
            do {
                pos = {
                    x: Math.floor(Math.random() * COLS),
                    y: Math.floor(Math.random() * ROWS),
                };
            } while (snake.some((s) => s.x === pos.x && s.y === pos.y));
            return pos;
        }

        function draw() {
            // Background
            ctx.fillStyle = '#0a0a0a';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // Grid (subtle)
            ctx.strokeStyle = 'rgba(255,255,255,0.02)';
            ctx.lineWidth = 0.5;
            for (let i = 0; i <= COLS; i++) {
                ctx.beginPath();
                ctx.moveTo(i * CELL, 0);
                ctx.lineTo(i * CELL, canvas.height);
                ctx.stroke();
            }
            for (let i = 0; i <= ROWS; i++) {
                ctx.beginPath();
                ctx.moveTo(0, i * CELL);
                ctx.lineTo(canvas.width, i * CELL);
                ctx.stroke();
            }

            // Snake
            snake.forEach((seg, i) => {
                const t = i / snake.length;
                const r = Math.round(99 + (236 - 99) * t);
                const g = Math.round(102 + (72 - 102) * t);
                const b = Math.round(241 + (153 - 241) * t);
                ctx.fillStyle = `rgb(${r},${g},${b})`;
                ctx.beginPath();
                ctx.roundRect(
                    seg.x * CELL + 1, seg.y * CELL + 1,
                    CELL - 2, CELL - 2, 4
                );
                ctx.fill();
            });

            // Food
            ctx.fillStyle = '#ec4899';
            ctx.shadowColor = '#ec4899';
            ctx.shadowBlur = 12;
            ctx.beginPath();
            ctx.roundRect(
                food.x * CELL + 2, food.y * CELL + 2,
                CELL - 4, CELL - 4, 6
            );
            ctx.fill();
            ctx.shadowBlur = 0;

            // Game over
            if (gameOver) {
                ctx.fillStyle = 'rgba(0,0,0,0.7)';
                ctx.fillRect(0, 0, canvas.width, canvas.height);
                ctx.fillStyle = '#fff';
                ctx.font = '700 24px Inter';
                ctx.textAlign = 'center';
                ctx.fillText('Game Over', canvas.width / 2, canvas.height / 2 - 10);
                ctx.font = '400 14px Inter';
                ctx.fillStyle = 'rgba(255,255,255,0.5)';
                ctx.fillText('Press Space to restart', canvas.width / 2, canvas.height / 2 + 20);
            }
        }

        function update() {
            if (gameOver) return;
            dir = { ...nextDir };
            const head = {
                x: (snake[0].x + dir.x + COLS) % COLS,
                y: (snake[0].y + dir.y + ROWS) % ROWS,
            };

            // Self collision
            if (snake.some((s) => s.x === head.x && s.y === head.y)) {
                gameOver = true;
                draw();
                return;
            }

            snake.unshift(head);

            if (head.x === food.x && head.y === food.y) {
                score++;
                scoreEl.textContent = 'Score: ' + score;
                food = spawnFood();
                if (speed > 70) speed -= 1;
            } else {
                snake.pop();
            }

            draw();
        }

        function tick() {
            update();
            loop = setTimeout(tick, speed);
        }

        function handleKey(e) {
            if (!document.getElementById('snakeOverlay')) return;
            const map = {
                ArrowUp: { x: 0, y: -1 }, w: { x: 0, y: -1 }, W: { x: 0, y: -1 },
                ArrowDown: { x: 0, y: 1 }, s: { x: 0, y: 1 }, S: { x: 0, y: 1 },
                ArrowLeft: { x: -1, y: 0 }, a: { x: -1, y: 0 }, A: { x: -1, y: 0 },
                ArrowRight: { x: 1, y: 0 }, d: { x: 1, y: 0 }, D: { x: 1, y: 0 },
            };
            if (map[e.key]) {
                const nd = map[e.key];
                // Prevent reversing
                if (nd.x !== -dir.x || nd.y !== -dir.y) {
                    nextDir = nd;
                }
                e.preventDefault();
            }
            if (e.key === ' ' && gameOver) {
                clearTimeout(loop);
                snake = [{ x: 10, y: 10 }];
                dir = { x: 1, y: 0 };
                nextDir = { x: 1, y: 0 };
                food = spawnFood();
                score = 0;
                speed = 130;
                gameOver = false;
                scoreEl.textContent = 'Score: 0';
                tick();
            }
            if (e.key === 'Escape') closeGame();
        }

        function closeGame() {
            clearTimeout(loop);
            document.removeEventListener('keydown', handleKey);
            overlay.remove();
            document.body.style.overflow = '';
        }

        document.addEventListener('keydown', handleKey);
        document.getElementById('snakeClose').addEventListener('click', closeGame);

        draw();
        tick();
    }
})();
