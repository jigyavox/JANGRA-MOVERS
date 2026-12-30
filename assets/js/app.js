
document.addEventListener("DOMContentLoaded", () => {

  // 1. PAGE LOADER
  const loader = document.getElementById("pageLoader");

  window.addEventListener("load", () => {
    setTimeout(() => {
      loader?.classList.add("loaded");
    }, 500);
  });

  // Fallback for slow loading
  setTimeout(() => {
    loader?.classList.add("loaded");
  }, 2500);


  // 2. HEADER SCROLL EFFECT
  const header = document.getElementById("header");

  function updateHeader() {
    if (!header) return;

    header.classList.toggle(
      "scrolled",
      window.scrollY > 30
    );
  }

  window.addEventListener("scroll", updateHeader, {
    passive: true
  });

  updateHeader();


  // 3. MOBILE NAVIGATION
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  menuToggle?.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");

    menuToggle.setAttribute(
      "aria-expanded",
      String(isOpen)
    );
  });

  mainNav?.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });


  // 4. SCROLL REVEAL ANIMATIONS
  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });

  } else {
    revealElements.forEach(element => {
      element.classList.add("visible");
    });
  }


  // 5. CURRENT YEAR
  const year = document.getElementById("currentYear");

  if (year) {
    year.textContent = new Date().getFullYear();
  }


  // 6. BUTTON HOVER FEEDBACK
  document.querySelectorAll(".button").forEach(button => {
    button.addEventListener("pointerdown", () => {
      button.style.transform = "scale(.97)";
    });

    button.addEventListener("pointerup", () => {
      button.style.transform = "";
    });

    button.addEventListener("pointerleave", () => {
      button.style.transform = "";
    });
  });


  // 7. IMAGE LOAD EFFECT
  document.querySelectorAll(".hero-image").forEach(image => {
    image.classList.add("image-ready");
  });


  // 8. SMOOTH ANCHOR NAVIGATION
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);

      if (target) {
        event.preventDefault();

        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });

});
