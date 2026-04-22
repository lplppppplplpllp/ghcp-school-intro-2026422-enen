const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function initReveal() {
  const targets = Array.from(document.querySelectorAll("[data-reveal]"));
  if (targets.length === 0) {
    return;
  }

  if (prefersReducedMotion.matches || !("IntersectionObserver" in window)) {
    targets.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  document.documentElement.classList.add("reveal-ready");
  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      });
    },
    {
      threshold: 0.18,
      rootMargin: "0px 0px -8% 0px"
    }
  );

  targets.forEach((target) => observer.observe(target));
}

function initActiveSectionNav() {
  const sectionLinks = Array.from(document.querySelectorAll("[data-nav-link]"));
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  if (sectionLinks.length === 0 || sections.length === 0) {
    return;
  }

  const linkBySection = new Map();
  sectionLinks.forEach((link) => {
    const hash = link.getAttribute("href");
    if (!hash || !hash.startsWith("#")) {
      return;
    }
    linkBySection.set(hash.slice(1), link);
  });

  const activate = (sectionId) => {
    sectionLinks.forEach((link) => {
      const hash = link.getAttribute("href");
      const isActive = hash === `#${sectionId}`;
      link.classList.toggle("is-active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  if (!("IntersectionObserver" in window)) {
    activate("hero");
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          activate(entry.target.id);
        }
      });
    },
    {
      threshold: 0.28,
      rootMargin: "-30% 0px -52% 0px"
    }
  );

  sections.forEach((section) => {
    if (linkBySection.has(section.id)) {
      observer.observe(section);
    }
  });
}

function initMobileMenu() {
  const toggleButton = document.querySelector("[data-menu-toggle]");
  const navLinks = document.querySelector("[data-nav-links]");
  if (!toggleButton || !navLinks) {
    return;
  }

  const closeMenu = () => {
    document.body.classList.remove("menu-open");
    toggleButton.setAttribute("aria-expanded", "false");
  };

  toggleButton.addEventListener("click", () => {
    const nextOpen = !document.body.classList.contains("menu-open");
    document.body.classList.toggle("menu-open", nextOpen);
    toggleButton.setAttribute("aria-expanded", String(nextOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  document.addEventListener("click", (event) => {
    if (!document.body.classList.contains("menu-open")) {
      return;
    }
    const target = event.target;
    if (!(target instanceof Node)) {
      return;
    }
    if (navLinks.contains(target) || toggleButton.contains(target)) {
      return;
    }
    closeMenu();
  });
}

function initFooterYear() {
  const year = new Date().getFullYear();
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = String(year);
  });
}

initReveal();
initActiveSectionNav();
initMobileMenu();
initFooterYear();
