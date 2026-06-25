// ====== PLANET DATA ======
const planets = [
    { name: "Merkuriy", icon: "🌑", size: 60, speed: 8, color: "#a0a0a0",
      distance: "57.9 mln km", temp: "−173°C ~ 427°C", atmosphere: "Deyarli yo'q", diameter: "4,879 km",
      fact: "Merkuriy Quyosh sistemasidagi eng kichik va eng tez sayyora. U Quyosh atrofida atigi 88 kunda aylanib chiqadi!" },
    { name: "Venera", icon: "🟡", size: 90, speed: 12, color: "#e8c547",
      distance: "108.2 mln km", temp: "462°C (o'rtacha)", atmosphere: "CO₂, juda qalin", diameter: "12,104 km",
      fact: "Venera Quyosh sistemasidagi eng issiq sayyora — uning atmosferasi issiqlikni ushlab turadi. Sirtida qo'rg'oshin eriydi!" },
    { name: "Yer", icon: "🌍", size: 120, speed: 16, color: "#4ca6ff",
      distance: "149.6 mln km", temp: "15°C (o'rtacha)", atmosphere: "N₂, O₂", diameter: "12,742 km",
      fact: "Yer — hayot mavjud bo'lgan yagona ma'lum sayyora. Uning 71% suv bilan qoplangan!" },
    { name: "Mars", icon: "🔴", size: 150, speed: 22, color: "#e05050",
      distance: "227.9 mln km", temp: "−63°C (o'rtacha)", atmosphere: "CO₂, yupqa", diameter: "6,779 km",
      fact: "Mars 'Qizil sayyora' deb ataladi. Unda Quyosh sistemasidagi eng baland tog' — Olimp tog'i (21 km) joylashgan!" },
    { name: "Yupiter", icon: "🟤", size: 190, speed: 30, color: "#c4956a",
      distance: "778.5 mln km", temp: "−110°C", atmosphere: "H₂, He", diameter: "139,820 km",
      fact: "Yupiterga 1,300 ta Yer sig'adi! Uning 'Katta Qizil Dog'i' — 350 yildan beri davom etayotgan bo'ron!" },
    { name: "Saturn", icon: "🪐", size: 225, speed: 38, color: "#e8d282",
      distance: "1.43 mlrd km", temp: "−140°C", atmosphere: "H₂, He", diameter: "116,460 km",
      fact: "Saturn suvda suzishi mumkin — uning zichligi suvnikidan kam! Halqalari muzdan va toshdan tashkil topgan." },
    { name: "Uran", icon: "🔵", size: 255, speed: 48, color: "#7de8e8",
      distance: "2.87 mlrd km", temp: "−195°C", atmosphere: "H₂, He, CH₄", diameter: "50,724 km",
      fact: "Uran yonboshlab aylangan yagona sayyora — uning o'qi 98° qiyshaygan! Koinotdagi eng sovuq sayyoralardan biri." },
    { name: "Neptun", icon: "🔵", size: 280, speed: 58, color: "#3d5fe8",
      distance: "4.50 mlrd km", temp: "−200°C", atmosphere: "H₂, He, CH₄", diameter: "49,244 km",
      fact: "Neptunda Quyosh sistemasidagi eng kuchli shamollar esadi — tezligi 2,100 km/soatga yetadi!" }
];

// ====== STAR CANVAS ======
const canvas = document.getElementById('starCanvas');
const ctx = canvas.getContext('2d');
let stars = [];
let mouseX = 0, mouseY = 0;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

function createStars() {
    stars = [];
    const count = Math.min(Math.floor((canvas.width * canvas.height) / 2000), 600);
    for (let i = 0; i < count; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 1.5 + 0.3,
            alpha: Math.random() * 0.8 + 0.2,
            speed: Math.random() * 0.02 + 0.005,
            phase: Math.random() * Math.PI * 2
        });
    }
}

function drawStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const time = Date.now() * 0.001;
    stars.forEach(star => {
        const flicker = Math.sin(time * star.speed * 10 + star.phase) * 0.3 + 0.7;
        const dx = (mouseX - canvas.width / 2) * 0.005 * star.radius;
        const dy = (mouseY - canvas.height / 2) * 0.005 * star.radius;
        ctx.beginPath();
        ctx.arc(star.x + dx, star.y + dy, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(200, 220, 255, ${star.alpha * flicker})`;
        ctx.fill();
    });
    requestAnimationFrame(drawStars);
}

resizeCanvas();
createStars();
drawStars();
window.addEventListener('resize', () => { resizeCanvas(); createStars(); });
document.addEventListener('mousemove', e => { mouseX = e.clientX; mouseY = e.clientY; });

// ====== CURSOR PARTICLES ======
const particlesContainer = document.getElementById('cursorParticles');
let lastParticle = 0;
document.addEventListener('mousemove', e => {
    if (Date.now() - lastParticle < 50) return;
    lastParticle = Date.now();
    const p = document.createElement('div');
    p.style.cssText = `position:fixed;left:${e.clientX}px;top:${e.clientY}px;width:4px;height:4px;
        background:${Math.random()>0.5?'#00d4ff':'#7c3aed'};border-radius:50%;pointer-events:none;
        z-index:9999;box-shadow:0 0 6px currentColor;transition:all 1s ease-out;`;
    particlesContainer.appendChild(p);
    requestAnimationFrame(() => {
        p.style.transform = `translate(${(Math.random()-0.5)*80}px, ${(Math.random()-0.5)*80}px) scale(0)`;
        p.style.opacity = '0';
    });
    setTimeout(() => p.remove(), 1000);
});

// ====== NAVIGATION ======
const nav = document.getElementById('mainNav');
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav-links');

window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
    // Update active link
    const sections = document.querySelectorAll('section[id]');
    let current = '';
    sections.forEach(section => {
        if (window.scrollY >= section.offsetTop - 200) current = section.id;
    });
    document.querySelectorAll('.nav-links a').forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
});

navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
});
document.querySelectorAll('.nav-links a').forEach(a => {
    a.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ====== HERO ANIMATIONS ======
window.addEventListener('load', () => {
    const delays = [300, 600, 900, 1200];
    document.querySelectorAll('#hero [data-animate]').forEach((el, i) => {
        setTimeout(() => { el.style.opacity = '1'; el.style.transform = 'translateY(0)'; }, delays[i] || 600);
    });
});

// ====== SCROLL ANIMATIONS (IntersectionObserver) ======
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Counter animation
            if (entry.target.closest('#facts')) startCounters();
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll('[data-animate]').forEach(el => {
    if (!el.closest('#hero')) observer.observe(el);
});

// ====== SOLAR SYSTEM BUILDER ======
function buildSolarSystem() {
    const container = document.getElementById('solarSystem');
    const selector = document.getElementById('planetSelector');
    const isMobile = window.innerWidth <= 768;
    const baseSize = isMobile ? 0.55 : 1;

    planets.forEach((p, i) => {
        // Orbit and animated planet
        const orbitSize = p.size * baseSize * 2;
        const orbit = document.createElement('div');
        orbit.className = 'orbit';
        orbit.style.width = orbitSize + 'px';
        orbit.style.height = orbitSize + 'px';
        orbit.style.animation = `orbit${i + 1} ${p.speed}s linear infinite`;

        const planet = document.createElement('div');
        planet.className = 'planet';
        planet.textContent = p.icon;
        planet.title = p.name;
        planet.addEventListener('click', (e) => {
            e.stopPropagation();
            showPlanetModal(p);
        });

        orbit.appendChild(planet);
        container.appendChild(orbit);
        
        // Static button for the selector
        if (selector) {
            const btn = document.createElement('button');
            btn.className = 'planet-btn';
            btn.innerHTML = `<span>${p.icon}</span> <span>${p.name}</span>`;
            btn.addEventListener('click', () => showPlanetModal(p));
            selector.appendChild(btn);
        }
    });
}
buildSolarSystem();

// ====== PLANET MODAL ======
const modal = document.getElementById('planetModal');
const backdrop = document.getElementById('modalBackdrop');
const closeBtn = document.getElementById('modalClose');

function showPlanetModal(p) {
    document.getElementById('modalIcon').textContent = p.icon;
    document.getElementById('modalTitle').textContent = p.name;
    document.getElementById('modalFact').textContent = p.fact;
    document.getElementById('modalStats').innerHTML = `
        <div class="stat"><div class="stat-label">Masofa</div><div class="stat-value">${p.distance}</div></div>
        <div class="stat"><div class="stat-label">Harorat</div><div class="stat-value">${p.temp}</div></div>
        <div class="stat"><div class="stat-label">Atmosfera</div><div class="stat-value">${p.atmosphere}</div></div>
        <div class="stat"><div class="stat-label">Diametr</div><div class="stat-value">${p.diameter}</div></div>`;
    modal.classList.add('active');
}

function closeModal() { modal.classList.remove('active'); }
closeBtn.addEventListener('click', closeModal);
backdrop.addEventListener('click', closeModal);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// ====== COUNTER ANIMATION ======
let countersStarted = false;
function startCounters() {
    if (countersStarted) return;
    countersStarted = true;
    document.querySelectorAll('.fact-number').forEach(el => {
        const target = parseInt(el.dataset.target);
        const suffix = el.dataset.suffix || '';
        const duration = 2000;
        const start = Date.now();
        function update() {
            const elapsed = Date.now() - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(eased * target);
            el.textContent = current.toLocaleString() + suffix;
            if (progress < 1) requestAnimationFrame(update);
        }
        update();
    });
}

// ====== SHOOTING STARS ======
function createShootingStar() {
    const star = document.createElement('div');
    star.className = 'shooting-star';

    // Random start position (top half of viewport, any horizontal position)
    const startX = Math.random() * window.innerWidth;
    const startY = Math.random() * (window.innerHeight * 0.6);

    // Random angle between 20-50 degrees
    const angleDeg = 20 + Math.random() * 30;
    const angleRad = angleDeg * (Math.PI / 180);

    // Travel distance
    const distance = 300 + Math.random() * 400;
    const dx = Math.cos(angleRad) * distance;
    const dy = Math.sin(angleRad) * distance;

    star.style.left = startX + 'px';
    star.style.top = startY + 'px';
    star.style.setProperty('--angle', angleDeg + 'deg');
    star.style.setProperty('--dx', dx + 'px');
    star.style.setProperty('--dy', dy + 'px');

    document.body.appendChild(star);
    setTimeout(() => star.remove(), 1500);
}

// Launch shooting star every 10 seconds
setInterval(createShootingStar, 10000);
// Also create one after 3 seconds so user sees it early
setTimeout(createShootingStar, 3000);

// ====== SMOOTH SCROLL FOR ALL ANCHOR LINKS ======
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        e.preventDefault();
        const target = document.querySelector(a.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});
