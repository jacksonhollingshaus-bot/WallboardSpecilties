import { gsap } from "gsap";

export function runPreloader() {
  return new Promise((resolve) => {
    const preloader = document.getElementById("preloader");
    const countEl = document.getElementById("preloaderCount");
    const path = document.querySelector(".preloader__stud-path");

    if (!preloader || !countEl) {
      resolve();
      return;
    }

    const counter = { val: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        preloader.classList.add("is-done");
        gsap.to(preloader, {
          yPercent: -100,
          duration: 0.9,
          ease: "power4.inOut",
          onComplete: () => {
            preloader.remove();
            resolve();
          },
        });
      },
    });

    tl.to(path, {
      strokeDashoffset: 0,
      duration: 1.4,
      ease: "power2.inOut",
    }, 0);

    tl.to(counter, {
      val: 100,
      duration: 1.4,
      ease: "power2.inOut",
      onUpdate: () => {
        countEl.textContent = Math.round(counter.val);
      },
    }, 0);

    tl.to({}, { duration: 0.35 });
  });
}
