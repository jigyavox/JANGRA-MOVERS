
document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector("#header");
  const menuToggle = document.querySelector("#menuToggle");
  const mainNav = document.querySelector("#mainNav");
  const loader = document.querySelector(".page-loader");

  // Page loader
  window.addEventListener("load", () => {
    if (loader) {
      loader.style.opacity = "0";
      loader.style.visibility = "hidden";
    }
  });

  setTimeout(() => {
    if (loader) {
      loader.style.opacity = "0";
      loader.style.visibility = "hidden";
    }
  }, 2500);

  // Header scroll effect
  const updateHeader = () => {
    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 40);
    }
  };

  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  // Mobile navigation
  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const opened = mainNav.classList.toggle("active");
      menuToggle.setAttribute("aria-expanded", String(opened));
    });

    mainNav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Staggered scroll reveal
  const revealItems = document.querySelectorAll(".reveal");

  revealItems.forEach((item, index) => {
    item.style.transitionDelay = `${(index % 4) * 110}ms`;
  });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px"
    });

    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("visible"));
  }

  // Gentle image parallax
  const images = document.querySelectorAll(".hero img");

  window.addEventListener("scroll", () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    images.forEach(img => {
      const rect = img.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < window.innerHeight) {
        const movement = (rect.top - window.innerHeight / 2) * -0.025;
        img.style.translate = `0 ${movement}px`;
      }
    });
  }, { passive: true });

  // Subtle pointer tilt for service cards
  document.querySelectorAll(".service-card").forEach(card => {
    card.addEventListener("pointermove", event => {
      if (window.innerWidth < 768) return;

      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;

      card.style.transform =
        `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateY(-8px)`;
    });

    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });

  // Current year
  const year = document.querySelector("#currentYear");
  if (year) year.textContent = new Date().getFullYear();

});
