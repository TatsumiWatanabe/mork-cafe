// Scroll reveal
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("visible");
      // stat items
      e.target
        .querySelectorAll(".stat-item")
        .forEach((el) => el.classList.add("visible"));
      io.unobserve(e.target);
    });
  },
  { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
);

document
  .querySelectorAll(".anim, .menu-category, .stat-row")
  .forEach((el) => io.observe(el));

// Hero parallax (center-based)
const heroSection = document.querySelector(".hero");
const bgImg = document.querySelector(".hero-bg img");
if (heroSection && bgImg) {
  const updateHeroParallax = () => {
    const rect = heroSection.getBoundingClientRect();
    const heroCenter = rect.top + rect.height / 2;
    const viewportCenter = window.innerHeight / 2;
    const offsetY = (viewportCenter - heroCenter) * 0.08;

    bgImg.style.transform = `scale(1.08) translateY(${offsetY}px)`;
  };

  window.addEventListener("scroll", updateHeroParallax, {
    passive: true,
  });
  window.addEventListener("resize", updateHeroParallax);
  updateHeroParallax();
}

// Mobile nav toggle
const nav = document.querySelector("nav");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

if (nav && navToggle && navLinks) {
  const closeMenu = () => {
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  };

  navToggle.addEventListener("click", () => {
    const willOpen = !nav.classList.contains("is-open");
    nav.classList.toggle("is-open", willOpen);
    navToggle.setAttribute("aria-expanded", String(willOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 900) {
      closeMenu();
    }
  });
}
