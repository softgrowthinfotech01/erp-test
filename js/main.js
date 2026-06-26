(function () {
  "use strict";

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGSAP = typeof gsap !== "undefined";
  if (hasGSAP && typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
  }

  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------- Star icons for testimonials ---------- */
  const starSVG = '<span><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.4 7.4H22l-6 4.4 2.3 7.2L12 16.8 5.7 21l2.3-7.2-6-4.4h7.6z"/></svg></span>';
  document.querySelectorAll(".testimonial__stars").forEach((el) => {
    el.innerHTML = starSVG.repeat(5);
  });

  /* ---------- Navigation ---------- */
  const nav = document.getElementById("nav");
  window.addEventListener("scroll", () => {
    nav.classList.toggle("scrolled", window.scrollY > 60);
  });

  const navToggle = document.getElementById("navToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  navToggle.addEventListener("click", () => {
    const open = mobileMenu.classList.toggle("open");
    navToggle.classList.toggle("open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    mobileMenu.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
  });
  mobileMenu.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      mobileMenu.classList.remove("open");
      navToggle.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    })
  );

  /* ---------- Scroll progress bar ---------- */
  const progress = document.getElementById("scrollProgress");
  window.addEventListener("scroll", () => {
    const h = document.documentElement;
    const scrolled = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
    progress.style.width = scrolled + "%";
  });

  /* ---------- Cosmic / astrology background ---------- */
  (function cosmos() {
    const canvas = document.getElementById("particles");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const DPR = Math.min(window.devicePixelRatio || 1, 2);
    let w, h, stars, planets, shootingStars, center, t = 0;

    // Planet definitions: orbit radius factor, size, speed, colour, ring
    const PLANET_DEFS = [
      { rf: 0.16, size: 3.4, speed: 0.55, color: "#d4af37", glow: "rgba(212,175,55,0.9)" },
      { rf: 0.26, size: 5.2, speed: 0.34, color: "#c98a4b", glow: "rgba(201,138,75,0.85)" },
      { rf: 0.37, size: 4.0, speed: 0.24, color: "#9fb8d4", glow: "rgba(159,184,212,0.8)" },
      { rf: 0.50, size: 7.0, speed: 0.16, color: "#e0c373", glow: "rgba(224,195,115,0.85)", ring: true },
      { rf: 0.64, size: 4.6, speed: 0.11, color: "#cf6d5b", glow: "rgba(207,109,91,0.8)" },
    ];

    function resize() {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * DPR;
      canvas.height = h * DPR;
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);

      // Cosmic centre sits toward the upper-right, like a distant sun
      center = { x: w * 0.78, y: h * 0.32 };

      const orbitBase = Math.min(w, h) * 0.9;
      const starCount = Math.min(220, Math.floor((w * h) / 7000));
      stars = Array.from({ length: starCount }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.3 + 0.25,
        base: Math.random() * 0.5 + 0.25,
        tw: Math.random() * 2 + 0.5,
        ph: Math.random() * Math.PI * 2,
        gold: Math.random() < 0.35,
      }));

      planets = PLANET_DEFS.map((p, i) => ({
        ...p,
        a: orbitBase * p.rf,            // semi-major
        b: orbitBase * p.rf * 0.62,     // semi-minor (tilted orbit)
        angle: Math.random() * Math.PI * 2,
        dir: i % 2 === 0 ? 1 : -1,
      }));

      shootingStars = [];
    }

    function spawnShootingStar() {
      const startX = Math.random() * w * 0.8;
      shootingStars.push({
        x: startX,
        y: Math.random() * h * 0.4,
        len: Math.random() * 140 + 80,
        speed: Math.random() * 6 + 7,
        angle: Math.PI * 0.18,
        life: 0,
        max: Math.random() * 40 + 40,
      });
    }

    function draw() {
      t += 0.016;
      ctx.clearRect(0, 0, w, h);

      // Nebula glow around the cosmic centre
      const neb = ctx.createRadialGradient(center.x, center.y, 0, center.x, center.y, Math.min(w, h) * 0.7);
      neb.addColorStop(0, "rgba(212,175,55,0.10)");
      neb.addColorStop(0.4, "rgba(120,90,40,0.05)");
      neb.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = neb;
      ctx.fillRect(0, 0, w, h);

      // Twinkling stars
      for (const s of stars) {
        const a = s.base + Math.sin(t * s.tw + s.ph) * 0.25;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.gold
          ? "rgba(212,175,55," + Math.max(0, a) + ")"
          : "rgba(235,235,245," + Math.max(0, a) + ")";
        ctx.fill();
      }

      // Constellation lines between nearby stars (subtle)
      ctx.lineWidth = 0.5;
      for (let i = 0; i < stars.length; i += 7) {
        const s1 = stars[i];
        const s2 = stars[(i + 5) % stars.length];
        const dx = s1.x - s2.x, dy = s1.y - s2.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 150) {
          ctx.strokeStyle = "rgba(212,175,55," + (0.12 * (1 - dist / 150)) + ")";
          ctx.beginPath();
          ctx.moveTo(s1.x, s1.y);
          ctx.lineTo(s2.x, s2.y);
          ctx.stroke();
        }
      }

      // Glowing cosmic centre (sun)
      const sun = ctx.createRadialGradient(center.x, center.y, 0, center.x, center.y, 60);
      sun.addColorStop(0, "rgba(255,238,180,0.9)");
      sun.addColorStop(0.3, "rgba(212,175,55,0.5)");
      sun.addColorStop(1, "rgba(212,175,55,0)");
      ctx.fillStyle = sun;
      ctx.beginPath();
      ctx.arc(center.x, center.y, 60, 0, Math.PI * 2);
      ctx.fill();

      // Orbits + planets
      for (const p of planets) {
        // orbit ring
        ctx.strokeStyle = "rgba(212,175,55,0.10)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(center.x, center.y, p.a, p.b, 0, 0, Math.PI * 2);
        ctx.stroke();

        p.angle += 0.0016 * p.speed * 60 * 0.016 * p.dir + p.speed * 0.004 * p.dir;
        const px = center.x + Math.cos(p.angle) * p.a;
        const py = center.y + Math.sin(p.angle) * p.b;

        // planet glow
        const pg = ctx.createRadialGradient(px, py, 0, px, py, p.size * 4);
        pg.addColorStop(0, p.glow);
        pg.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = pg;
        ctx.beginPath();
        ctx.arc(px, py, p.size * 4, 0, Math.PI * 2);
        ctx.fill();

        // planet body
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fill();

        // ring (Saturn-like)
        if (p.ring) {
          ctx.strokeStyle = "rgba(224,195,115,0.6)";
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.ellipse(px, py, p.size * 2.2, p.size * 0.8, -0.5, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // Shooting stars
      if (Math.random() < 0.008 && shootingStars.length < 3) spawnShootingStar();
      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const ss = shootingStars[i];
        ss.x += Math.cos(ss.angle) * ss.speed;
        ss.y += Math.sin(ss.angle) * ss.speed;
        ss.life++;
        const tailX = ss.x - Math.cos(ss.angle) * ss.len;
        const tailY = ss.y - Math.sin(ss.angle) * ss.len;
        const grad = ctx.createLinearGradient(ss.x, ss.y, tailX, tailY);
        const fade = 1 - ss.life / ss.max;
        grad.addColorStop(0, "rgba(255,245,210," + Math.max(0, fade) + ")");
        grad.addColorStop(1, "rgba(255,245,210,0)");
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(ss.x, ss.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();
        if (ss.life > ss.max || ss.x > w + 50 || ss.y > h + 50) shootingStars.splice(i, 1);
      }

      requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener("resize", resize);

    if (prefersReduced) {
      // Render a single static cosmic frame, no animation loop
      draw = function () {};
      // draw one frame manually
      (function staticFrame() {
        t = 1;
        ctx.clearRect(0, 0, w, h);
        for (const s of stars) {
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fillStyle = s.gold ? "rgba(212,175,55,0.5)" : "rgba(235,235,245,0.5)";
          ctx.fill();
        }
      })();
      return;
    }
    draw();
  })();

  if (!hasGSAP) return;

  /* ---------- Hero intro ---------- */
  const heroLines = gsap.utils.toArray(".hero__title .line > span");
  const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
  tl.from(".hero__eyebrow", { y: 30, opacity: 0, duration: 0.8 })
    .from(heroLines, { yPercent: 110, duration: 1, stagger: 0.12 }, "-=0.4")
    .from(".hero__sub", { y: 30, opacity: 0, duration: 0.8 }, "-=0.6")
    .from(".hero__cta", { y: 30, opacity: 0, duration: 0.8 }, "-=0.6")
    .from(".hero__scroll", { opacity: 0, duration: 1 }, "-=0.4");

  /* ---------- Hero parallax ---------- */
  gsap.to(".hero__media", {
    yPercent: 25,
    ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
  });

  /* ---------- Generic fade-up ---------- */
  gsap.utils.toArray(".fade-up").forEach((el) => {
    gsap.from(el, {
      y: 50,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 88%" },
    });
  });

  /* ---------- Image reveal ---------- */
  gsap.utils.toArray(".reveal-img").forEach((el) => {
    const img = el.querySelector("img");
    gsap.set(el, { clipPath: "inset(100% 0 0 0)" });
    gsap.to(el, {
      clipPath: "inset(0% 0 0 0)",
      duration: 1.2,
      ease: "power4.out",
      scrollTrigger: { trigger: el, start: "top 85%" },
    });
    if (img) {
      gsap.from(img, {
        scale: 1.3,
        duration: 1.4,
        ease: "power4.out",
        scrollTrigger: { trigger: el, start: "top 85%" },
      });
    }
  });

  /* ---------- Animated counters ---------- */
  gsap.utils.toArray("[data-count]").forEach((el) => {
    const target = +el.getAttribute("data-count");
    const obj = { val: 0 };
    ScrollTrigger.create({
      trigger: el,
      start: "top 90%",
      once: true,
      onEnter: () => {
        gsap.to(obj, {
          val: target,
          duration: 2,
          ease: "power2.out",
          onUpdate: () => {
            el.textContent = Math.floor(obj.val).toLocaleString();
          },
        });
      },
    });
  });

  /* ---------- Industries horizontal scroll ---------- */
  const track = document.getElementById("industriesTrack");
  const pin = document.getElementById("industriesPin");
  if (track && pin && window.innerWidth > 720) {
    const getScrollAmount = () => track.scrollWidth - window.innerWidth + 64;
    gsap.to(track, {
      x: () => -getScrollAmount(),
      ease: "none",
      scrollTrigger: {
        trigger: "#industries",
        start: "top top",
        end: () => "+=" + getScrollAmount(),
        pin: pin,
        scrub: 1,
        invalidateOnRefresh: true,
      },
    });
  }

  /* ---------- 3D tilt on service cards ---------- */
  if (!prefersReduced && window.matchMedia("(hover: hover)").matches) {
    document.querySelectorAll(".tilt").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        gsap.to(card, {
          rotateY: px * 12,
          rotateX: -py * 12,
          duration: 0.4,
          transformPerspective: 800,
          ease: "power2.out",
        });
      });
      card.addEventListener("mouseleave", () => {
        gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.6, ease: "power3.out" });
      });
    });
  }

  /* ---------- Testimonials auto slide (seamless loop) ---------- */
  const tTrack = document.getElementById("testimonialTrack");
  if (tTrack && !prefersReduced) {
    tTrack.innerHTML += tTrack.innerHTML; // duplicate for loop
    const half = tTrack.scrollWidth / 2;
    const loop = gsap.to(tTrack, {
      x: -half,
      duration: 28,
      ease: "none",
      repeat: -1,
    });
    tTrack.addEventListener("mouseenter", () => loop.pause());
    tTrack.addEventListener("mouseleave", () => loop.play());
  }

  /* ---------- Smooth anchor scrolling ---------- */
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      if (id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const y = target.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top: y, behavior: prefersReduced ? "auto" : "smooth" });
    });
  });

  /* ---------- Cosmic custom cursor ---------- */
  (function cursor() {
    // Skip on touch devices or reduced motion
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch || prefersReduced) return;

    const dot = document.createElement("div");
    dot.className = "cursor-dot";
    const ring = document.createElement("div");
    ring.className = "cursor-ring";
    document.body.appendChild(ring);
    document.body.appendChild(dot);
    document.body.classList.add("has-custom-cursor");

    let mouseX = window.innerWidth / 2, mouseY = window.innerHeight / 2;
    let ringX = mouseX, ringY = mouseY;
    let lastSpark = 0;

    window.addEventListener("mousemove", (e) => {
      mouseX = e.clientX; mouseY = e.clientY;
      dot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;

      // Emit a tiny star spark while moving
      const now = performance.now();
      if (now - lastSpark > 45) {
        lastSpark = now;
        const spark = document.createElement("div");
        spark.className = "cursor-spark";
        spark.style.left = mouseX + "px";
        spark.style.top = mouseY + "px";
        const off = (Math.random() - 0.5) * 14;
        spark.style.setProperty("--dx", off + "px");
        spark.style.setProperty("--dy", (Math.random() * 18 + 6) + "px");
        document.body.appendChild(spark);
        setTimeout(() => spark.remove(), 700);
      }
    });

    // Smooth trailing ring
    (function follow() {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      ring.style.transform = `translate(${ringX}px, ${ringY}px)`;
      requestAnimationFrame(follow);
    })();

    // Grow on interactive elements
    const interactive = "a, button, .service-card, .project, input, select, textarea, .nav__link";
    document.addEventListener("mouseover", (e) => {
      if (e.target.closest(interactive)) document.body.classList.add("cursor-hover");
    });
    document.addEventListener("mouseout", (e) => {
      if (e.target.closest(interactive)) document.body.classList.remove("cursor-hover");
    });

    // Click pulse
    document.addEventListener("mousedown", () => document.body.classList.add("cursor-down"));
    document.addEventListener("mouseup", () => document.body.classList.remove("cursor-down"));

    // Hide when leaving the window
    document.addEventListener("mouseleave", () => { dot.style.opacity = "0"; ring.style.opacity = "0"; });
    document.addEventListener("mouseenter", () => { dot.style.opacity = "1"; ring.style.opacity = "1"; });
  })();

  /* ---------- Contact form ---------- */
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    if (!name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      status.textContent = "Please enter your name and a valid email.";
      status.style.color = "#e08b8b";
      return;
    }
    status.style.color = "var(--gold)";
    status.textContent = "Thank you, " + name + ". Our team will reach out shortly.";
    form.reset();
  });

  ScrollTrigger.refresh();
})();
