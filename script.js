
// ===== MOBILE NAVIGATION =====
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    menuBtn.textContent = navLinks.classList.contains("active")
        ? "✕"
        : "☰";
});

// Close menu after clicking a navigation link
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuBtn.textContent = "☰";
    });
});


// ===== SCROLL REVEAL ANIMATION =====
const revealElements = document.querySelectorAll(
    ".section, .hero-card, .project-card, .skill-card, .about-card"
);

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, {
    threshold: 0.05
});

revealElements.forEach(element => {
    element.classList.add("reveal");
    observer.observe(element);
});


// ===== CURRENT YEAR =====
const footerText = document.querySelector(".footer p");

if (footerText) {
    footerText.textContent =
        `© ${new Date().getFullYear()} Asmitha. Designed & Built with passion.`;
}

// ===== ACTIVE NAVIGATION =====
const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
    let currentSection = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }
    });

    navItems.forEach(link => {
        link.classList.toggle(
            "active-link",
            link.getAttribute("href") === `#${currentSection}`
        );
    });
});

/* ===== MIDNIGHT AURORA BACKGROUND ===== */

body {
    background-color: #070816;
    background-image:
        radial-gradient(ellipse at 15% 15%, rgba(111, 52, 230, 0.20), transparent 38%),
        radial-gradient(ellipse at 85% 35%, rgba(0, 190, 255, 0.13), transparent 35%),
        radial-gradient(ellipse at 50% 90%, rgba(130, 40, 190, 0.14), transparent 40%);
    background-attachment: fixed;
    overflow-x: hidden;
}

/* Glowing grid */
body::before {
    content: "";
    position: fixed;
    inset: 0;
    z-index: -1;
    pointer-events: none;

    background-image:
        linear-gradient(rgba(139, 92, 246, 0.055) 1px, transparent 1px),
        linear-gradient(90deg, rgba(139, 92, 246, 0.055) 1px, transparent 1px);

    background-size: 55px 55px;

    mask-image: linear-gradient(
        to bottom,
        black,
        transparent 90%
    );
}

/* Aurora glow */
body::after {
    content: "";
    position: fixed;
    width: 400px;
    height: 400px;
    top: 15%;
    left: -200px;
    z-index: -1;
    pointer-events: none;

    background: rgba(120, 60, 255, 0.13);
    filter: blur(120px);
    border-radius: 50%;

    animation: auroraFloat 9s ease-in-out infinite alternate;
}

@keyframes auroraFloat {
    from {
        transform: translate(0, 0);
    }
    to {
        transform: translate(250px, 120px);
    }
}

/* Premium glass cards */
.about-card,
.education-card,
.skill-card,
.project-card,
.hero-card,
.contact-card {
    background: rgba(18, 23, 43, 0.72);
    backdrop-filter: blur(15px);
    -webkit-backdrop-filter: blur(15px);
    border: 1px solid rgba(167, 139, 250, 0.16);
    box-shadow: 0 15px 45px rgba(0, 0, 0, 0.20);
}

/* Neon hover */
.project-card:hover,
.skill-card:hover,
.education-card:hover {
    border-color: #8b5cf6;
    box-shadow: 0 0 30px rgba(139, 92, 246, 0.20);
}

/* Premium section headings */
.section-title {
    letter-spacing: -1.5px;
}

.section-title span {
    background: linear-gradient(90deg, #a78bfa, #38bdf8);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
}

/* ===== PREMIUM HERO REDESIGN ===== */

.hero {
    position: relative;
    min-height: 680px;
    gap: 65px;
}

.hero-content {
    position: relative;
    z-index: 2;
}

.hero .eyebrow {
    display: inline-block;
    padding: 8px 15px;
    border: 1px solid rgba(139, 92, 246, 0.4);
    border-radius: 30px;
    background: rgba(139, 92, 246, 0.10);
}

.hero h1 {
    font-size: clamp(42px, 5.5vw, 72px);
    letter-spacing: -3px;
    line-height: 1.12;
}

.hero-description {
    line-height: 1.9;
    font-size: 16px;
}

.hero-card {
    position: relative;
    min-height: 390px;
    border-radius: 28px;
    border: 1px solid rgba(139, 92, 246, 0.4);
    background: linear-gradient(
        145deg,
        rgba(36, 28, 70, 0.8),
        rgba(10, 20, 42, 0.9)
    );
    box-shadow:
        0 0 40px rgba(139, 92, 246, 0.12),
        inset 0 0 30px rgba(56, 189, 248, 0.04);
    transition: transform 0.4s ease;
}

.hero-card:hover {
    transform: translateY(-10px) rotate(1deg);
}

.profile-symbol {
    font-size: 95px;
    font-weight: 700;
    text-shadow: 0 0 30px rgba(56, 189, 248, 0.5);
    animation: symbolFloat 3s ease-in-out infinite;
}

@keyframes symbolFloat {
    0%, 100% {
        transform: translateY(0);
    }
    50% {
        transform: translateY(-12px);
    }
}

.hero-status {
    display: inline-flex;
    align-items: center;
    padding: 9px 14px;
    border-radius: 30px;
    background: rgba(34, 197, 94, 0.08);
    border: 1px solid rgba(34, 197, 94, 0.2);
}

.primary-btn {
    box-shadow: 0 5px 25px rgba(139, 92, 246, 0.25);
}

@media (max-width: 700px) {
    .hero {
        min-height: auto;
        gap: 40px;
    }

    .hero h1 {
        letter-spacing: -1.5px;
    }

    .hero-card {
        min-height: 300px;
    }
}

/* ===== CREATIVE PROJECT CARDS ===== */

.projects-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 25px;
}

.project-card {
    position: relative;
    overflow: hidden;
    padding: 35px;
    min-height: 270px;
    border-radius: 20px;
    background: linear-gradient(
        145deg,
        rgba(24, 28, 55, 0.95),
        rgba(10, 15, 30, 0.95)
    );
    transition: all 0.4s ease;
}

.project-card::before {
    content: "";
    position: absolute;
    width: 180px;
    height: 180px;
    top: -100px;
    right: -70px;
    background: #8b5cf6;
    filter: blur(80px);
    opacity: 0.25;
    transition: 0.4s;
}

.project-card:hover {
    transform: translateY(-10px);
    border-color: #a78bfa;
    box-shadow: 0 15px 45px rgba(139, 92, 246, 0.18);
}

.project-card:hover::before {
    opacity: 0.55;
}

.project-number {
    display: inline-block;
    padding: 7px 13px;
    border-radius: 8px;
    background: rgba(139, 92, 246, 0.15);
    border: 1px solid rgba(139, 92, 246, 0.3);
    color: #c4b5fd;
    letter-spacing: 2px;
}

.project-card h3 {
    position: relative;
    font-size: 27px;
    margin-top: 22px;
}

.project-card p {
    position: relative;
    line-height: 1.8;
}

.project-tags span {
    border: 1px solid rgba(139, 92, 246, 0.2);
    transition: 0.3s;
}

.project-tags span:hover {
    background: #8b5cf6;
    color: white;
}

@media (max-width: 700px) {
    .projects-grid {
        grid-template-columns: 1fr;
    }

    .project-card {
        padding: 25px;
    }
}


