
document.addEventListener("DOMContentLoaded", () => {

  const header = document.querySelector("#header");
  const menuToggle = document.querySelector("#menuToggle");
  const mainNav = document.querySelector("#mainNav");
  const loader = document.querySelector(".page-loader");

  // PAGE LOADER
  const hideLoader = () => {
    if (loader) loader.classList.add("hide");
  };

  window.addEventListener("load", hideLoader);
  setTimeout(hideLoader, 2500);

  // HEADER SCROLL ANIMATION
  const updateHeader = () => {
    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 40);
    }
  };

  window.addEventListener("scroll", updateHeader, {
    passive: true
  });

  updateHeader();

  // MOBILE MENU
  if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", () => {
      const opened = mainNav.classList.toggle("active");

      menuToggle.setAttribute(
        "aria-expanded",
        String(opened)
      );

      menuToggle.setAttribute(
        "aria-label",
        opened ? "Close menu" : "Open menu"
      );

      menuToggle.textContent = opened ? "✕" : "☰";
    });

    mainNav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open menu");
        menuToggle.textContent = "☰";
      });
    });

    document.addEventListener("click", event => {
      if (
        !mainNav.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        mainNav.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open menu");
        menuToggle.textContent = "☰";
      }
    });

  }

  // ADVANCED SCROLL REVEAL
  const revealItems = document.querySelectorAll(
    ".reveal, .reveal-left, .reveal-right"
  );

  revealItems.forEach((item, index) => {
    item.style.transitionDelay = `${(index % 4) * 100}ms`;
  });

  if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          revealObserver.unobserve(entry.target);
        }

      });

    }, {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px"
    });

    revealItems.forEach(item => {
      revealObserver.observe(item);
    });

  } else {

    revealItems.forEach(item => {
      item.classList.add("active");
    });

  }

  // HERO IMAGE PARALLAX
  const heroImages = document.querySelectorAll(".hero img");

  let ticking = false;

  const updateParallax = () => {

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      ticking = false;
      return;
    }

    heroImages.forEach(img => {

      const rect = img.getBoundingClientRect();

      if (rect.bottom > 0 && rect.top < window.innerHeight) {
        const movement =
          (rect.top - window.innerHeight / 2) * -0.025;

        img.style.transform = `translate3d(0, ${movement}px, 0)`;
      }

    });

    ticking = false;
  };

  window.addEventListener("scroll", () => {

    if (!ticking) {
      window.requestAnimationFrame(updateParallax);
      ticking = true;
    }

  }, { passive: true });

  // SERVICE CARD TILT
  document.querySelectorAll(".service-card").forEach(card => {

    card.addEventListener("pointermove", event => {

      if (window.innerWidth < 768) return;

      const rect = card.getBoundingClientRect();

      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;

      card.style.transform =
        `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-8px)`;

    });

    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });

  });

  // ANIMATED COUNTERS
  const counters = document.querySelectorAll("[data-count]");

  const counterObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

      if (!entry.isIntersecting) return;

      const counter = entry.target;
      const target = Number(counter.dataset.count);

      if (!Number.isFinite(target)) {
        counterObserver.unobserve(counter);
        return;
      }

      const duration = 1800;
      const startTime = performance.now();

      const animate = currentTime => {

        const progress = Math.min(
          (currentTime - startTime) / duration,
          1
        );

        const eased = 1 - Math.pow(1 - progress, 3);

        counter.textContent = Math.floor(target * eased);

        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          counter.textContent = target;
        }

      };

      requestAnimationFrame(animate);
      counterObserver.unobserve(counter);

    });

  }, { threshold: 0.5 });

  counters.forEach(counter => counterObserver.observe(counter));

  // CURRENT YEAR
  const year = document.querySelector("#currentYear");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

});
