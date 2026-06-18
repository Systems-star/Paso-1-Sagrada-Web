const body = document.body;
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
const currentPage = body.dataset.page;

document.querySelectorAll("[data-nav]").forEach((link) => {
  if (link.dataset.nav === currentPage) {
    link.classList.add("active");
  }

  link.addEventListener("click", () => {
    body.classList.remove("menu-open");
    menuButton?.setAttribute("aria-expanded", "false");
  });
});

menuButton?.addEventListener("click", () => {
  const isOpen = body.classList.toggle("menu-open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

document.addEventListener("click", (event) => {
  if (!body.classList.contains("menu-open")) return;
  if (nav?.contains(event.target) || menuButton?.contains(event.target)) return;
  body.classList.remove("menu-open");
  menuButton?.setAttribute("aria-expanded", "false");
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

document.querySelectorAll(".reveal").forEach((element, index) => {
  element.style.transitionDelay = `${Math.min(index * 45, 220)}ms`;
  revealObserver.observe(element);
});

document.querySelectorAll("img").forEach((image) => {
  image.addEventListener("error", () => {
    const frame = image.closest(
      ".logo-slot, .hero-media, .media-frame, .product-image, .detail-image, .offer-image, .gallery-item"
    );

    if (frame) {
      frame.classList.add("is-missing");
      frame.dataset.fallback = image.alt || "Imagen Sagrada";
    }

    image.hidden = true;
  });
});
