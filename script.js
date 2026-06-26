/* ===================================
   OPEN PLATE — script.js
   =================================== */

// ─── NAV SCROLL ───────────────────────────────────────────
const nav = document.getElementById("nav");
window.addEventListener(
  "scroll",
  () => {
    nav.classList.toggle("scrolled", window.scrollY > 40);
  },
  { passive: true },
);

// ─── MOBILE MENU ──────────────────────────────────────────
const burger = document.getElementById("burger");
const mobileMenu = document.getElementById("mobileMenu");
let menuOpen = false;

burger.addEventListener("click", () => {
  menuOpen = !menuOpen;
  mobileMenu.classList.toggle("open", menuOpen);
  burger.querySelectorAll("span").forEach((s, i) => {
    if (menuOpen) {
      if (i === 0) s.style.transform = "translateY(7px) rotate(45deg)";
      if (i === 1) s.style.transform = "translateY(-7px) rotate(-45deg)";
    } else {
      s.style.transform = "";
    }
  });
});

mobileMenu.querySelectorAll("a").forEach((a) => {
  a.addEventListener("click", () => {
    menuOpen = false;
    mobileMenu.classList.remove("open");
    burger.querySelectorAll("span").forEach((s) => (s.style.transform = ""));
  });
});

// ─── SCROLL REVEAL ────────────────────────────────────────
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
      }
    });
  },
  { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
);

document.querySelectorAll(".reveal-up, .reveal-float").forEach((el) => {
  revealObserver.observe(el);
});

// ─── FAQ ACCORDION ────────────────────────────────────────
function toggleFaq(btn) {
  const item = btn.closest(".faq-item");
  const isOpen = item.classList.contains("open");

  // Close all
  document
    .querySelectorAll(".faq-item.open")
    .forEach((el) => el.classList.remove("open"));

  // Toggle current
  if (!isOpen) item.classList.add("open");
}
window.toggleFaq = toggleFaq;

// ─── BUILD YOUR PLATE ─────────────────────────────────────
const buildData = {
  base: {
    "Brown Rice": { protein: 5, carbs: 46, fat: 2, cal: 218, emoji: "🍚" },
    Quinoa: { protein: 8, carbs: 39, fat: 4, cal: 222, emoji: "🌾" },
    Greens: { protein: 3, carbs: 8, fat: 1, cal: 52, emoji: "🥬" },
    "Cauli Rice": { protein: 4, carbs: 10, fat: 1, cal: 64, emoji: "🥦" },
  },
  protein: {
    Salmon: { protein: 28, carbs: 0, fat: 12, cal: 220, emoji: "🐟" },
    Chicken: { protein: 36, carbs: 0, fat: 6, cal: 196, emoji: "🍗" },
    Chickpeas: { protein: 15, carbs: 27, fat: 4, cal: 202, emoji: "🫘" },
    Tofu: { protein: 18, carbs: 4, fat: 9, cal: 176, emoji: "⬜" },
  },
  topping: {
    Avocado: { protein: 2, carbs: 9, fat: 15, cal: 160, emoji: "🥑" },
    Edamame: { protein: 11, carbs: 10, fat: 5, cal: 122, emoji: "🫛" },
    "Pickled Ginger": { protein: 0, carbs: 4, fat: 0, cal: 20, emoji: "🌸" },
    "Roasted Seeds": { protein: 5, carbs: 4, fat: 10, cal: 122, emoji: "🌻" },
  },
  sauce: {
    Tahini: { protein: 3, carbs: 4, fat: 8, cal: 98, emoji: "🍯" },
    "Miso Ginger": { protein: 1, carbs: 6, fat: 2, cal: 46, emoji: "🫙" },
    "Herb Oil": { protein: 0, carbs: 0, fat: 7, cal: 62, emoji: "🌿" },
    "No Sauce": { protein: 0, carbs: 0, fat: 0, cal: 0, emoji: "✗" },
  },
};

let currentSelections = {
  base: "Brown Rice",
  protein: "Salmon",
  topping: "Avocado",
  sauce: "Tahini",
};

function selectOpt(btn, category) {
  // Deactivate siblings in same group
  const stepEl = btn.closest(".build-step");
  stepEl
    .querySelectorAll(".step-opt")
    .forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");

  // Activate step
  document
    .querySelectorAll(".build-step")
    .forEach((s) => s.classList.remove("active"));
  stepEl.classList.add("active");

  // Store selection
  currentSelections[category] = btn.textContent.trim();

  updatePreview();
}
window.selectOpt = selectOpt;

function updatePreview() {
  let totals = { protein: 0, carbs: 0, fat: 0, cal: 0 };
  let emojis = [];

  for (const [cat, name] of Object.entries(currentSelections)) {
    const d = buildData[cat][name];
    if (d) {
      totals.protein += d.protein;
      totals.carbs += d.carbs;
      totals.fat += d.fat;
      totals.cal += d.cal;
      if (d.emoji && d.emoji !== "✗") emojis.push(d.emoji);
    }
  }

  // Update text
  document.getElementById("proteinVal").textContent = totals.protein + "g";
  document.getElementById("carbsVal").textContent = totals.carbs + "g";
  document.getElementById("fatVal").textContent = totals.fat + "g";
  document.getElementById("totalKcal").textContent = totals.cal;

  // Update bars (max reasonable values: protein 60g, carbs 120g, fat 40g)
  document.getElementById("proteinBar").style.width =
    Math.min(100, (totals.protein / 60) * 100) + "%";
  document.getElementById("carbsBar").style.width =
    Math.min(100, (totals.carbs / 120) * 100) + "%";
  document.getElementById("fatBar").style.width =
    Math.min(100, (totals.fat / 40) * 100) + "%";

  // Update plate emoji
  const plateEmoji = document.getElementById("plateEmoji");
  const display = emojis.slice(0, 1)[0] || "🥗";
  if (plateEmoji.textContent !== display) {
    plateEmoji.style.transform = "scale(0.7) rotate(-10deg)";
    setTimeout(() => {
      plateEmoji.textContent = display;
      plateEmoji.style.transform = "scale(1) rotate(0deg)";
    }, 150);
  }

  // Update price
  const base = 50;
  const extras = Object.values(currentSelections).length * 7;
  const price = base + extras;
  const cartBtn = document.querySelector(".builder-preview .btn-primary");
  if (cartBtn) cartBtn.textContent = `Add to Cart — R${price}`;
}

// ─── MEAL CARD DRAG SCROLL ────────────────────────────────
const scrollWrap = document.querySelector(".meals-scroll-wrap");
if (scrollWrap) {
  let isDown = false,
    startX,
    scrollLeft;

  scrollWrap.addEventListener("mousedown", (e) => {
    isDown = true;
    scrollWrap.style.cursor = "grabbing";
    startX = e.pageX - scrollWrap.offsetLeft;
    scrollLeft = scrollWrap.scrollLeft;
  });

  scrollWrap.addEventListener("mouseleave", () => {
    isDown = false;
    scrollWrap.style.cursor = "grab";
  });

  scrollWrap.addEventListener("mouseup", () => {
    isDown = false;
    scrollWrap.style.cursor = "grab";
  });

  scrollWrap.addEventListener("mousemove", (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - scrollWrap.offsetLeft;
    const walk = (x - startX) * 1.5;
    scrollWrap.scrollLeft = scrollLeft - walk;
  });
}

// ─── NUTRITION RING ANIMATION ─────────────────────────────
const ringObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateRing();
        ringObserver.disconnect();
      }
    });
  },
  { threshold: 0.5 },
);

const ringWrap = document.querySelector(".nutrition-ring-wrap");
if (ringWrap) ringObserver.observe(ringWrap);

function animateRing() {
  const protein = document.querySelector(".ring-protein");
  const carbs = document.querySelector(".ring-carbs");
  const fat = document.querySelector(".ring-fat");
  const label = document.querySelector(".ring-label-main");

  // Animate from 0
  protein.style.transition = "stroke-dasharray 1.2s cubic-bezier(.4,0,.2,1)";
  carbs.style.transition =
    "stroke-dasharray 1.2s cubic-bezier(.4,0,.2,1) .2s, stroke-dashoffset 1.2s cubic-bezier(.4,0,.2,1) .2s";
  fat.style.transition =
    "stroke-dasharray 1.2s cubic-bezier(.4,0,.2,1) .4s, stroke-dashoffset 1.2s cubic-bezier(.4,0,.2,1) .4s";

  setTimeout(() => {
    protein.style.strokeDasharray = "188 377";
    carbs.style.strokeDasharray = "141 377";
    fat.style.strokeDasharray = "47 377";
  }, 100);

  // Count up calories
  let current = 0;
  const target = 530;
  const duration = 1400;
  const start = performance.now();
  function countUp(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    current = Math.round(ease * target);
    if (label) label.textContent = current;
    if (progress < 1) requestAnimationFrame(countUp);
  }
  requestAnimationFrame(countUp);
}

// ─── SMOOTH SCROLL FOR NAV LINKS ─────────────────────────
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const target = document.querySelector(a.getAttribute("href"));
    if (target) {
      e.preventDefault();
      const offset = 72;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  });
});

// ─── MEAL CARD "ADD TO ORDER" FEEDBACK ───────────────────
document.querySelectorAll(".meal-btn").forEach((btn) => {
  btn.addEventListener("click", function () {
    const original = this.textContent;
    this.textContent = "✓ Added!";
    this.style.background = "var(--sage)";
    setTimeout(() => {
      this.textContent = original;
      this.style.background = "";
    }, 1800);
  });
});

// ─── PARALLAX HERO ORBS (subtle) ─────────────────────────
const orbs = document.querySelectorAll(".hero-orb");
window.addEventListener(
  "scroll",
  () => {
    const y = window.scrollY;
    orbs.forEach((orb, i) => {
      const speed = [0.08, 0.05, 0.12][i] || 0.06;
      orb.style.transform = `translateY(${y * speed}px)`;
    });
  },
  { passive: true },
);

// ─── HERO SCROLL HINT FADE ────────────────────────────────
const scrollHint = document.querySelector(".hero-scroll-hint");
if (scrollHint) {
  window.addEventListener(
    "scroll",
    () => {
      scrollHint.style.opacity = window.scrollY > 60 ? "0" : "1";
    },
    { passive: true },
  );
}

// ─── INIT ─────────────────────────────────────────────────
updatePreview();
