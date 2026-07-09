import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function initGallery() {
  const items = Array.from(document.querySelectorAll(".gallery__item"));
  if (!items.length) return;

  // staggered reveal as items scroll into view
  items.forEach((item, i) => {
    gsap.from(item, {
      y: 40,
      opacity: 0,
      duration: 0.9,
      ease: "power3.out",
      scrollTrigger: {
        trigger: item,
        start: "top 92%",
      },
      delay: (i % 3) * 0.06,
    });
  });

  initLightbox(items);
}

function initLightbox(items) {
  const lightbox = document.getElementById("lightbox");
  if (!lightbox) return;

  const imgEl = lightbox.querySelector(".lightbox__img");
  const capEl = lightbox.querySelector(".lightbox__caption");
  const closeBtn = lightbox.querySelector(".lightbox__close");
  const prevBtn = lightbox.querySelector(".lightbox__prev");
  const nextBtn = lightbox.querySelector(".lightbox__next");

  let current = 0;

  function show(index) {
    current = (index + items.length) % items.length;
    const item = items[current];
    const full = item.getAttribute("data-full");
    const title = item.getAttribute("data-title") || "";
    const cat = item.getAttribute("data-cat") || "";
    imgEl.setAttribute("src", full);
    imgEl.setAttribute("alt", title);
    capEl.innerHTML = `<em>${cat}</em><strong>${title}</strong>`;
  }

  function open(index) {
    show(index);
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (window.__lenis) window.__lenis.stop();
  }

  function close() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (window.__lenis) window.__lenis.start();
  }

  items.forEach((item, i) => {
    item.addEventListener("click", () => open(i));
  });

  closeBtn.addEventListener("click", close);
  prevBtn.addEventListener("click", () => show(current - 1));
  nextBtn.addEventListener("click", () => show(current + 1));

  lightbox.addEventListener("click", (e) => {
    // click on the dark backdrop (not the image or buttons) closes
    if (e.target === lightbox || e.target.classList.contains("lightbox__stage")) close();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("is-open")) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft") show(current - 1);
    else if (e.key === "ArrowRight") show(current + 1);
  });
}
