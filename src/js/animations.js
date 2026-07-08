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

export function initServicesPin() {
  const pinEl = document.querySelector(".services__pin");
  const track = document.querySelector(".services__track");
  if (!pinEl || !track) return;

  const mq = window.matchMedia("(min-width: 721px)");
  let st;

  function setup() {
    if (st) st.kill();
    if (!mq.matches) return;

    const distance = () => track.scrollWidth - pinEl.clientWidth;

    st = ScrollTrigger.create({
      trigger: pinEl,
      start: "top top",
      end: () => "+=" + distance(),
      pin: true,
      scrub: 1,
      invalidateOnRefresh: true,
      animation: gsap.to(track, {
        x: () => -distance(),
        ease: "none",
      }),
    });
  }

  setup();
  mq.addEventListener("change", setup);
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

export function initWorkAndServiceMedia() {
  document.querySelectorAll(".work-item__clip img, .service-card__media img").forEach((img) => {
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
