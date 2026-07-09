import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { splitLines } from "./split-lines.js";

gsap.registerPlugin(ScrollTrigger);

export function initNav() {
  const nav = document.querySelector("[data-nav]");
  if (!nav) return;

  let lastY = window.scrollY;

  ScrollTrigger.create({
    start: 0,
    end: "max",
    onUpdate: (self) => {
      const y = window.scrollY;
      nav.classList.toggle("is-scrolled", y > 40);
      if (y > lastY && y > 200) {
        nav.classList.add("is-hidden");
      } else {
        nav.classList.remove("is-hidden");
      }
      lastY = y;
    },
  });
}

export function playHeroIntro() {
  const tl = gsap.timeline({ delay: 0.1 });
  tl.to(".hero__eyebrow .reveal-line span", { yPercent: 0, duration: 1, ease: "power4.out" }, 0)
    .to(".hero__title .reveal-line span", { yPercent: 0, duration: 1.1, ease: "power4.out", stagger: 0.08 }, 0.08)
    .to(".hero__sub .reveal-line span", { yPercent: 0, duration: 1, ease: "power4.out" }, 0.35)
    .to(".hero__actions", { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, 0.5)
    .to(".hero__scroll", { opacity: 1, duration: 0.6 }, 0.7);

  return tl;
}

export function setHeroInitialState() {
  gsap.set(".hero__eyebrow .reveal-line span, .hero__title .reveal-line span, .hero__sub .reveal-line span", {
    yPercent: 110,
  });
  gsap.set(".hero__actions", { opacity: 0, y: 20 });
  gsap.set(".hero__scroll", { opacity: 0 });
}

export function initTextReveals() {
  const headingSelectors = [
    ".section-title",
    ".contact__title",
    ".service-card__body h3",
    ".process__item h3",
  ];

  document.querySelectorAll(headingSelectors.join(",")).forEach((el) => {
    const lines = splitLines(el);
    gsap.set(lines, { yPercent: 110 });
    gsap.to(lines, {
      yPercent: 0,
      duration: 1,
      ease: "power4.out",
      stagger: 0.09,
      scrollTrigger: {
        trigger: el,
        start: "top 88%",
      },
    });
  });

  document.querySelectorAll(".eyebrow.reveal-text, .about__p, .testimonial, .stat").forEach((el) => {
    gsap.from(el, {
      y: 24,
      opacity: 0,
      duration: 0.9,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "top 90%",
      },
    });
  });
}

export function initCounters() {
  document.querySelectorAll("[data-count]").forEach((el) => {
    const target = parseFloat(el.getAttribute("data-count"));
    const suffix = el.getAttribute("data-suffix") || "";
    const counter = { val: 0 };

    ScrollTrigger.create({
      trigger: el,
      start: "top 85%",
      once: true,
      onEnter: () => {
        gsap.to(counter, {
          val: target,
          duration: 1.8,
          ease: "power2.out",
          onUpdate: () => {
            el.textContent = Math.round(counter.val) + suffix;
          },
        });
      },
    });
  });
}

export function initServicesDrag() {
  const scroller = document.querySelector(".services__pin");
  if (!scroller) return;

  let isDown = false;
  let startX = 0;
  let startScroll = 0;
  let lastX = 0;
  let lastT = 0;
  let velocity = 0; // px per ms
  let momentumId = null;
  let moved = false;

  function stopMomentum() {
    if (momentumId) cancelAnimationFrame(momentumId);
    momentumId = null;
  }

  function onDown(e) {
    // only respond to primary mouse button / touch / pen
    if (e.button != null && e.button !== 0) return;
    isDown = true;
    moved = false;
    startX = e.clientX;
    startScroll = scroller.scrollLeft;
    lastX = e.clientX;
    lastT = performance.now();
    velocity = 0;
    stopMomentum();
    scroller.classList.add("is-dragging");
  }

  function onMove(e) {
    if (!isDown) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 3) moved = true;
    scroller.scrollLeft = startScroll - dx;

    const now = performance.now();
    const dt = now - lastT;
    if (dt > 0) velocity = (e.clientX - lastX) / dt;
    lastX = e.clientX;
    lastT = now;
  }

  function onUp() {
    if (!isDown) return;
    isDown = false;
    scroller.classList.remove("is-dragging");

    // fling: carry the last velocity, then ease to a stop and hold
    let v = velocity * 16; // approx px per frame
    if (Math.abs(v) < 1) return;

    function momentum() {
      scroller.scrollLeft -= v;
      v *= 0.93; // friction
      if (Math.abs(v) > 0.4) {
        momentumId = requestAnimationFrame(momentum);
      } else {
        momentumId = null;
      }
    }
    momentum();
  }

  // stop momentum the instant the user grabs it again or scrolls another way
  scroller.addEventListener("pointerdown", onDown);
  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("pointerup", onUp);
  window.addEventListener("pointercancel", onUp);
  scroller.addEventListener("wheel", stopMomentum, { passive: true });

  // suppress the click that fires after a drag so a fling doesn't trigger links
  scroller.addEventListener(
    "click",
    (e) => {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
      }
    },
    true
  );
}

export function initParallax() {
  document.querySelectorAll("[data-speed]").forEach((el) => {
    const speed = parseFloat(el.getAttribute("data-speed"));
    gsap.to(el, {
      yPercent: (1 - speed) * 24,
      ease: "none",
      scrollTrigger: {
        trigger: el,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });
  });
}

export function initServiceMedia() {
  document.querySelectorAll(".service-card__media img").forEach((img) => {
    gsap.fromTo(
      img,
      { scale: 1.25 },
      {
        scale: 1.05,
        ease: "none",
        scrollTrigger: {
          trigger: img,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      }
    );
  });
}

export function initAboutMedia() {
  const media = document.querySelector(".about__media img");
  if (!media) return;
  gsap.fromTo(
    media,
    { yPercent: -12 },
    {
      yPercent: 6,
      ease: "none",
      scrollTrigger: {
        trigger: ".about",
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    }
  );
}

export function initFooterYear() {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}
