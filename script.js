const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

const toggle = document.querySelector(".nav-toggle");
const mobileNav = document.getElementById("nav-mobile");
const productToggle = document.querySelector(".nav-dropdown-toggle");
const productMenu = document.querySelector(".nav-dropdown-menu");

if (productToggle && productMenu) {
  productToggle.addEventListener("click", () => {
    const open = productToggle.getAttribute("aria-expanded") === "true";
    productToggle.setAttribute("aria-expanded", String(!open));
    productMenu.hidden = open;
  });
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".nav-dropdown")) {
      productToggle.setAttribute("aria-expanded", "false");
      productMenu.hidden = true;
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      productToggle.setAttribute("aria-expanded", "false");
      productMenu.hidden = true;
      productToggle.focus();
    }
  });
}

if (toggle && mobileNav) {
  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    mobileNav.hidden = open;
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      mobileNav.hidden = true;
    });
  });
}

function initCarousel() {
  const root = document.querySelector("[data-carousel]");
  if (!root) return;

  const slides = [...root.querySelectorAll(".hero-slide")];
  const dotsHost = root.querySelector(".hero-carousel-dots");
  if (slides.length === 0) return;

  const intervalMs = Number(root.dataset.interval) || 5500;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let index = 0;
  let timerId = null;

  slides.forEach((_, i) => {
    if (!dotsHost) return;
    const dot = document.createElement("button");
    dot.type = "button";
    dot.role = "tab";
    dot.setAttribute("aria-label", `Imagen ${i + 1} de ${slides.length}`);
    dot.addEventListener("click", () => {
      goTo(i);
      restartTimer();
    });
    dotsHost.appendChild(dot);
  });

  const dots = dotsHost ? [...dotsHost.querySelectorAll("button")] : [];

  function goTo(next) {
    slides[index]?.classList.remove("is-active");
    index = (next + slides.length) % slides.length;
    slides[index]?.classList.add("is-active");
    dots.forEach((dot, i) => {
      dot.setAttribute("aria-selected", i === index ? "true" : "false");
    });
  }

  function restartTimer() {
    if (timerId) clearInterval(timerId);
    if (reducedMotion || slides.length < 2) return;
    timerId = setInterval(() => goTo(index + 1), intervalMs);
  }

  goTo(0);
  restartTimer();

  root.addEventListener("mouseenter", () => {
    if (timerId) clearInterval(timerId);
  });
  root.addEventListener("mouseleave", restartTimer);
}

initCarousel();
