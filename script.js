/* ==========================================================
   VaultofCodes Homepage JavaScript
   Features:
   - Mobile navbar
   - Scroll progress
   - Active nav links
   - Mouse glow
   - Lightfall background
   - Particle network canvas
   - Scroll reveal
   - Magnetic buttons
   - Tilt cards
   - Animated counters
   - Program filters
   - Typing text animation
   - Dummy action toast
========================================================== */

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

document.addEventListener("DOMContentLoaded", () => {
  initHeader();
  initCursorGlow();
  initLightfall();
  initParticleCanvas();
  initRevealAnimations();
  initCounters();
  initMagneticButtons();
  initTiltCards();
  initProgramFilters();
  initTypingWord();
  initDummyActions();
  initProductGlow();
  initParallax();
});

/* ================= HEADER ================= */
function initHeader() {
  const header = document.getElementById("siteHeader");
  const progress = document.getElementById("scrollProgress");
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");

  function updateHeader() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progressWidth = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    header.classList.toggle("is-scrolled", scrollTop > 10);
    progress.style.width = `${progressWidth}%`;
  }

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("is-open");

      menuToggle.classList.toggle("is-open", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      document.body.classList.toggle("menu-open", isOpen);
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("is-open");
        menuToggle.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
        document.body.classList.remove("menu-open");
      });
    });
  }

  const sectionLinks = [...navLinks].filter((link) => {
    const href = link.getAttribute("href");
    return href && href.startsWith("#") && href.length > 1;
  });

  const sections = sectionLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const id = entry.target.getAttribute("id");

          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
          });
        });
      },
      {
        root: null,
        threshold: 0.35,
        rootMargin: "-35% 0px -50% 0px",
      }
    );

    sections.forEach((section) => observer.observe(section));
  }
}

/* ================= CURSOR GLOW ================= */
function initCursorGlow() {
  const glow = document.querySelector(".cursor-glow");

  if (!glow || prefersReducedMotion || window.matchMedia("(pointer: coarse)").matches) {
    return;
  }

  let mouseX = -1000;
  let mouseY = -1000;
  let currentX = mouseX;
  let currentY = mouseY;

  window.addEventListener(
    "pointermove",
    (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
    },
    { passive: true }
  );

  function animateGlow() {
    currentX += (mouseX - currentX) * 0.15;
    currentY += (mouseY - currentY) * 0.15;

    glow.style.setProperty("--x", `${currentX}px`);
    glow.style.setProperty("--y", `${currentY}px`);

    requestAnimationFrame(animateGlow);
  }

  animateGlow();
}

/* ================= LIGHTFALL BACKGROUND ================= */
function initLightfall() {
  const lightfall = document.getElementById("lightfall");

  if (!lightfall) return;

  const count = window.innerWidth < 700 ? 14 : 30;

  for (let i = 0; i < count; i++) {
    const line = document.createElement("span");

    line.style.setProperty("--left", `${Math.random() * 100}%`);
    line.style.setProperty("--height", `${90 + Math.random() * 160}px`);
    line.style.setProperty("--duration", `${4 + Math.random() * 8}s`);
    line.style.setProperty("--delay", `${Math.random() * -10}s`);
    line.style.setProperty("--opacity", `${0.12 + Math.random() * 0.38}`);

    lightfall.appendChild(line);
  }
}

/* ================= PARTICLE CANVAS ================= */
function initParticleCanvas() {
  const canvas = document.getElementById("particleCanvas");

  if (!canvas || prefersReducedMotion) return;

  const ctx = canvas.getContext("2d");
  let width = 0;
  let height = 0;
  let dpr = 1;
  let particles = [];

  const mouse = {
    x: null,
    y: null,
  };

  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();

    width = rect.width;
    height = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    createParticles();
  }

  function createParticles() {
    const amount = Math.min(
      100,
      Math.max(38, Math.floor(window.innerWidth / 18))
    );

    particles = Array.from({ length: amount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.42,
      vy: (Math.random() - 0.5) * 0.42,
      radius: 0.8 + Math.random() * 1.7,
    }));
  }

  function updateParticle(particle) {
    particle.x += particle.vx;
    particle.y += particle.vy;

    if (particle.x < 0 || particle.x > width) particle.vx *= -1;
    if (particle.y < 0 || particle.y > height) particle.vy *= -1;

    if (mouse.x !== null && mouse.y !== null) {
      const dx = particle.x - mouse.x;
      const dy = particle.y - mouse.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < 120 && distance > 0) {
        particle.x += (dx / distance) * 0.26;
        particle.y += (dy / distance) * 0.26;
      }
    }
  }

  function drawParticles() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      updateParticle(p);

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(125, 211, 252, 0.8)";
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const maxDistance = 118;

        if (distance < maxDistance) {
          const opacity = (1 - distance / maxDistance) * 0.22;

          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(167, 139, 250, ${opacity})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      if (mouse.x !== null && mouse.y !== null) {
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 160) {
          const opacity = (1 - distance / 160) * 0.35;

          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(6, 182, 212, ${opacity})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(drawParticles);
  }

  window.addEventListener("resize", resizeCanvas);

  window.addEventListener(
    "pointermove",
    (event) => {
      const rect = canvas.getBoundingClientRect();

      mouse.x = event.clientX - rect.left;
      mouse.y = event.clientY - rect.top;
    },
    { passive: true }
  );

  window.addEventListener("pointerleave", () => {
    mouse.x = null;
    mouse.y = null;
  });

  resizeCanvas();
  drawParticles();
}

/* ================= SCROLL REVEAL ================= */
function initRevealAnimations() {
  const revealElements = document.querySelectorAll(".reveal");

  if (!revealElements.length) return;

  if (!("IntersectionObserver" in window)) {
    revealElements.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      });
    },
    {
      threshold: 0.18,
      rootMargin: "0px 0px -80px 0px",
    }
  );

  revealElements.forEach((element) => observer.observe(element));
}

/* ================= ANIMATED COUNTERS ================= */
function initCounters() {
  const counters = document.querySelectorAll("[data-counter]");

  if (!counters.length) return;

  function animateCounter(element) {
    if (element.dataset.done === "true") return;

    element.dataset.done = "true";

    const target = Number(element.dataset.counter || 0);
    const suffix = element.dataset.suffix || "";
    const duration = 1500;
    const startTime = performance.now();

    function update(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.round(target * eased);

      element.textContent = `${value}${suffix}`;

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  }

  if (!("IntersectionObserver" in window)) {
    counters.forEach(animateCounter);
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
        }
      });
    },
    { threshold: 0.55 }
  );

  counters.forEach((counter) => observer.observe(counter));
}

/* ================= MAGNETIC BUTTONS ================= */
function initMagneticButtons() {
  if (prefersReducedMotion || window.matchMedia("(pointer: coarse)").matches) return;

  const magneticItems = document.querySelectorAll(".magnetic");

  magneticItems.forEach((item) => {
    item.addEventListener("mousemove", (event) => {
      const rect = item.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;

      item.style.transform = `translate(${x * 0.18}px, ${y * 0.24}px)`;
    });

    item.addEventListener("mouseleave", () => {
      item.style.transform = "translate(0, 0)";
    });
  });
}

/* ================= TILT CARDS ================= */
function initTiltCards() {
  if (prefersReducedMotion || window.matchMedia("(pointer: coarse)").matches) return;

  const cards = document.querySelectorAll(".tilt-card");

  cards.forEach((card) => {
    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();

      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      const rotateX = ((y / rect.height) - 0.5) * -9;
      const rotateY = ((x / rect.width) - 0.5) * 9;

      card.style.transform = `
        perspective(900px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        translateY(-6px)
      `;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

/* ================= PROGRAM FILTERS ================= */
function initProgramFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".program-card");

  if (!buttons.length || !cards.length) return;

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;

      buttons.forEach((btn) => btn.classList.remove("is-active"));
      button.classList.add("is-active");

      cards.forEach((card) => {
        const category = card.dataset.category;
        const shouldShow = filter === "all" || category === filter;

        card.classList.toggle("is-hidden", !shouldShow);
      });
    });
  });
}

/* ================= TYPING WORD ================= */
function initTypingWord() {
  const wordElement = document.getElementById("typingWord");

  if (!wordElement || prefersReducedMotion) return;

  const words = [
    "Technology Education",
    "Training",
    "Internships",
    "Workshops",
    "Software Products",
    "SaaS Platforms",
  ];

  let index = 0;

  setInterval(() => {
    wordElement.classList.add("is-changing");

    setTimeout(() => {
      index = (index + 1) % words.length;
      wordElement.textContent = words[index];
      wordElement.classList.remove("is-changing");
    }, 220);
  }, 2400);
}

/* ================= DUMMY BUTTON ACTIONS ================= */
function initDummyActions() {
  const dummyActions = document.querySelectorAll(".dummy-action");

  dummyActions.forEach((action) => {
    action.addEventListener("click", (event) => {
      event.preventDefault();
      showToast("Demo button — connect this to your real page later.");
    });
  });
}

function showToast(message) {
  const toast = document.getElementById("toast");

  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timer);

  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

/* ================= PRODUCT CARD GLOW ================= */
function initProductGlow() {
  const productCards = document.querySelectorAll(".product-card");

  productCards.forEach((card) => {
    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;

      card.style.setProperty("--mx", `${x}%`);
      card.style.setProperty("--my", `${y}%`);
    });
  });
}

/* ================= PARALLAX ================= */
function initParallax() {
  if (prefersReducedMotion || window.matchMedia("(max-width: 920px)").matches) return;

  const parallaxItems = document.querySelectorAll("[data-parallax]");

  if (!parallaxItems.length) return;

  let ticking = false;

  function updateParallax() {
    parallaxItems.forEach((item) => {
      const speed = Number(item.dataset.parallax || 0.04);
      const rect = item.getBoundingClientRect();
      const offset = rect.top * -speed;

      item.style.transform = `translate3d(0, ${offset}px, 0)`;
    });

    ticking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        requestAnimationFrame(updateParallax);
        ticking = true;
      }
    },
    { passive: true }
  );

  updateParallax();
}