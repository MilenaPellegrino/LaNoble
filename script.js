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

function initProductGalleries() {
  document.querySelectorAll(".detail-gallery").forEach((gallery) => {
    const mainImage = gallery.querySelector(".detail-gallery-main img");
    const thumbnails = [...gallery.querySelectorAll(".detail-gallery-thumbs img")];
    if (!mainImage) return;

    const images = [mainImage, ...thumbnails].map((image) => ({
      src: image.currentSrc || image.src,
      alt: image.alt || mainImage.alt,
    }));
    let currentIndex = 0;

    function showMainImage(index) {
      currentIndex = (index + images.length) % images.length;
      const selected = images[currentIndex];
      mainImage.src = selected.src;
      mainImage.alt = selected.alt;
      const source = mainImage.closest("picture")?.querySelector("source");
      if (source) source.srcset = selected.src;
    }

    const dialog = document.createElement("dialog");
    dialog.className = "product-lightbox";
    dialog.setAttribute("aria-label", "Galería de imágenes del producto");
    dialog.innerHTML = `
      <button class="product-lightbox-close" type="button" aria-label="Cerrar">×</button>
      <button class="product-lightbox-prev" type="button" aria-label="Imagen anterior">‹</button>
      <img alt="" />
      <button class="product-lightbox-next" type="button" aria-label="Imagen siguiente">›</button>
      <p class="product-lightbox-caption" aria-live="polite"></p>`;
    document.body.appendChild(dialog);

    const lightboxImage = dialog.querySelector("img");
    const caption = dialog.querySelector(".product-lightbox-caption");
    const previous = dialog.querySelector(".product-lightbox-prev");
    const next = dialog.querySelector(".product-lightbox-next");

    function showLightboxImage(index) {
      currentIndex = (index + images.length) % images.length;
      lightboxImage.src = images[currentIndex].src;
      lightboxImage.alt = images[currentIndex].alt;
      caption.textContent = `${currentIndex + 1} / ${images.length}`;
      showMainImage(currentIndex);
    }

    mainImage.addEventListener("click", () => {
      showLightboxImage(currentIndex);
      dialog.showModal();
      dialog.querySelector(".product-lightbox-close").focus();
    });

    thumbnails.forEach((thumbnail, index) => {
      const item = thumbnail.closest("li");
      if (item) {
        item.tabIndex = 0;
        item.setAttribute("role", "button");
        item.setAttribute("aria-label", `Ver imagen ${index + 2}`);
      }
      const selectThumbnail = () => showMainImage(index + 1);
      item?.addEventListener("click", selectThumbnail);
      item?.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          selectThumbnail();
        }
      });
    });

    previous.addEventListener("click", () => showLightboxImage(currentIndex - 1));
    next.addEventListener("click", () => showLightboxImage(currentIndex + 1));
    dialog.querySelector(".product-lightbox-close").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") showLightboxImage(currentIndex - 1);
      if (event.key === "ArrowRight") showLightboxImage(currentIndex + 1);
    });
  });
}

initProductGalleries();
