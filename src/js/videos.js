// Play service-card videos only while they're on screen — keeps 4 looping
// clips from all decoding at once, and respects reduced-motion preferences.
export function initServiceVideos() {
  const videos = Array.from(document.querySelectorAll(".service-card__video"));
  if (!videos.length) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion) {
    // Show a still frame instead of autoplaying motion.
    videos.forEach((v) => {
      v.removeAttribute("autoplay");
      v.pause();
    });
    return;
  }

  if (!("IntersectionObserver" in window)) return;

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const v = entry.target;
        if (entry.isIntersecting) {
          const p = v.play();
          if (p && p.catch) p.catch(() => {});
        } else {
          v.pause();
        }
      });
    },
    { threshold: 0.2 }
  );

  videos.forEach((v) => io.observe(v));
}
