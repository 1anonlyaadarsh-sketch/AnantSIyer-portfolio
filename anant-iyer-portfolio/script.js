// Initialize ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Set Year
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Add gsap-loaded class to body to disable CSS transitions
document.body.classList.add("gsap-loaded");

/* ==========================================
   1. Premium Fluid Custom Cursor (Desktop Only)
   ========================================== */
const isDesktop = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const cursorDot = document.querySelector(".custom-cursor-dot");
const cursorRing = document.querySelector(".custom-cursor-ring");

if (isDesktop && cursorDot && cursorRing) {
  // Set initial position out of view
  gsap.set([cursorDot, cursorRing], { xPercent: -50, yPercent: -50, x: -100, y: -100 });

  const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  const mouse = { x: pos.x, y: pos.y };

  // quickTo for high-performance fluid spring interpolation
  const xDotTo = gsap.quickTo(cursorDot, "x", { duration: 0.08, ease: "power3.out" });
  const yDotTo = gsap.quickTo(cursorDot, "y", { duration: 0.08, ease: "power3.out" });

  const xRingTo = gsap.quickTo(cursorRing, "x", { duration: 0.35, ease: "power2.out" });
  const yRingTo = gsap.quickTo(cursorRing, "y", { duration: 0.35, ease: "power2.out" });

  window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    
    xDotTo(mouse.x);
    yDotTo(mouse.y);
    
    xRingTo(mouse.x);
    yRingTo(mouse.y);
  });

  // Track hover states for interactive elements
  const hoverables = document.querySelectorAll("a, button, .btn, .cell, .timeline-item, .contact-links a");
  hoverables.forEach((el) => {
    el.addEventListener("mouseenter", () => {
      document.body.classList.add("cursor-hovering");
    });
    el.addEventListener("mouseleave", () => {
      document.body.classList.add("cursor-hovering");
      // Double check active state
      setTimeout(() => {
        if (!el.matches(":hover")) {
          document.body.classList.remove("cursor-hovering");
        }
      }, 50);
    });
  });

  // Hide cursor when leaving window
  document.addEventListener("mouseleave", () => {
    gsap.to([cursorDot, cursorRing], { opacity: 0, duration: 0.3 });
  });
  document.addEventListener("mouseenter", () => {
    gsap.to([cursorDot, cursorRing], { opacity: 1, duration: 0.3 });
  });
}

/* ==========================================
   2. Page Load Animations (Hero Bento Entrance)
   ========================================== */
const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });

// Stagger entrance of header elements
heroTl.from(".site-header", {
  y: -50,
  opacity: 0,
  duration: 1,
  delay: 0.2
});

// Stagger entrance of Bento grid cell items
if (document.querySelector(".hero .cell")) {
  heroTl.from(".hero .cell", {
    opacity: 0,
    y: 60,
    scale: 0.95,
    duration: 0.85,
    stagger: 0.08,
    ease: "back.out(1.3)",
    clearProps: "transform,opacity"
  }, "-=0.6");
}

/* ==========================================
   3. ScrollTrigger Section Reveals
   ========================================== */
const sections = gsap.utils.toArray(".section");

sections.forEach((section) => {
  const head = section.querySelector(".section-head");
  const cells = section.querySelectorAll(".cell");

  if (head) {
    gsap.from(head, {
      opacity: 0,
      y: 40,
      duration: 0.8,
      ease: "power2.out",
      scrollTrigger: {
        trigger: head,
        start: "top 88%",
        toggleActions: "play none none none"
      }
    });
  }

  if (cells.length > 0) {
    gsap.from(cells, {
      opacity: 0,
      y: 50,
      scale: 0.97,
      duration: 0.8,
      stagger: 0.08,
      ease: "power2.out",
      scrollTrigger: {
        trigger: section,
        start: "top 80%",
        toggleActions: "play none none none"
      },
      clearProps: "transform,opacity"
    });
  }
});

/* ==========================================
   4. Ambient Glowing Parallax & Floating
   ========================================== */
if (document.querySelector(".ambient")) {
  // Slow wandering float
  gsap.to(".ambient-a", {
    x: "random(-60, 60)",
    y: "random(-60, 60)",
    duration: 12,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  gsap.to(".ambient-b", {
    x: "random(-50, 50)",
    y: "random(-50, 50)",
    duration: 15,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  // Scroll parallax linking
  gsap.to(".ambient-a", {
    yPercent: 30,
    ease: "none",
    scrollTrigger: {
      trigger: "body",
      start: "top top",
      end: "bottom bottom",
      scrub: true
    }
  });

  gsap.to(".ambient-b", {
    yPercent: -20,
    ease: "none",
    scrollTrigger: {
      trigger: "body",
      start: "top top",
      end: "bottom bottom",
      scrub: true
    }
  });
}

/* ==========================================
   5. Interactive 3D Card Hover Tilt
   ========================================== */
if (isDesktop) {
  const cells = document.querySelectorAll(".cell");
  cells.forEach((cell) => {
    // Skip tilt effect on photo cells to avoid image distortion
    if (cell.classList.contains("cell-photo")) return;

    cell.addEventListener("mousemove", (e) => {
      const rect = cell.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const xc = rect.width / 2;
      const yc = rect.height / 2;
      const angleX = (yc - y) / 12; // vertical tilt range
      const angleY = (x - xc) / 12; // horizontal tilt range

      gsap.to(cell, {
        rotateX: angleX,
        rotateY: angleY,
        scale: 1.015,
        boxShadow: "0 28px 65px rgba(23, 22, 20, 0.12)",
        duration: 0.3,
        ease: "power2.out",
        transformPerspective: 1000
      });
    });

    cell.addEventListener("mouseleave", () => {
      gsap.to(cell, {
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        boxShadow: "0 18px 50px rgba(23, 22, 20, 0.06)",
        duration: 0.5,
        ease: "power2.out"
      });
    });
  });
}

/* ==========================================
   6. Interactive Magnetic Hover Buttons
   ========================================== */
if (isDesktop) {
  const magnetics = document.querySelectorAll(".btn, .logo, .contact-links a");
  
  magnetics.forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      gsap.to(el, {
        x: x * 0.35,
        y: y * 0.35,
        duration: 0.3,
        ease: "power2.out"
      });
    });

    el.addEventListener("mouseleave", () => {
      gsap.to(el, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: "elastic.out(1.1, 0.4)"
      });
    });
  });
}
