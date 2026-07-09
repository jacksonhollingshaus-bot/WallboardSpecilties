import { gsap } from "gsap";

export function initCursor() {
  const cursor = document.querySelector(".cursor");
  if (!cursor || window.matchMedia("(hover: none)").matches) return;

  const dot = cursor.querySelector(".cursor__dot");
  const ring = cursor.querySelector(".cursor__ring");

  const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  const ringPos = { ...pos };

  // Position the dot and ring at the starting point. NOTE: we intentionally do
  // NOT transform the `.cursor` container — it stays pinned at (0,0) so the
  // dot/ring x/y values map directly to real page coordinates. Offsetting the
  // container here would double up with the child offsets and desync the cursor.
  gsap.set(dot, { x: pos.x, y: pos.y });
  gsap.set(ring, { x: ringPos.x, y: ringPos.y });

  window.addEventListener(
    "pointermove",
    (e) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      // Dot locks exactly to the real pointer position, every frame.
      gsap.set(dot, { x: pos.x, y: pos.y });
    },
    { passive: true }
  );

  // Ring follows the dot with a light trail so it still feels alive, but tight
  // enough that it reads as "attached" to the real cursor.
  gsap.ticker.add(() => {
    ringPos.x += (pos.x - ringPos.x) * 0.28;
    ringPos.y += (pos.y - ringPos.y) * 0.28;
    gsap.set(ring, { x: ringPos.x, y: ringPos.y });
  });

  document.querySelectorAll("[data-cursor='link']").forEach((el) => {
    el.addEventListener("mouseenter", () => cursor.classList.add("is-link"));
    el.addEventListener("mouseleave", () => cursor.classList.remove("is-link"));
  });
}
