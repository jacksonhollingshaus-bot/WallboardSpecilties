import "./css/style.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { runPreloader } from "./js/preloader.js";
import { initSmoothScroll } from "./js/smooth-scroll.js";
import { initCursor } from "./js/cursor.js";
import { initMagnetic } from "./js/magnetic.js";
import { initHeroScene } from "./js/hero-scene.js";
import { initGallery } from "./js/gallery.js";
import { initServiceVideos } from "./js/videos.js";
import {
  initNav,
  playHeroIntro,
  setHeroInitialState,
  initTextReveals,
  initCounters,
  initServicesDrag,
  initParallax,
  initServiceMedia,
  initAboutMedia,
  initFooterYear,
} from "./js/animations.js";

gsap.registerPlugin(ScrollTrigger);

setHeroInitialState();
initFooterYear();

const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();

Promise.all([runPreloader(), fontsReady]).then(() => {
  const lenis = initSmoothScroll();
  window.__lenis = lenis;

  initCursor();
  initMagnetic();
  initHeroScene(document.getElementById("heroCanvas"));

  initNav();
  initTextReveals();
  initCounters();
  initServicesDrag();
  initParallax();
  initServiceMedia();
  initServiceVideos();
  initGallery();
  initAboutMedia();

  playHeroIntro();

  requestAnimationFrame(() => ScrollTrigger.refresh());
});

document.addEventListener("click", (e) => {
  const anchor = e.target.closest("a[href^='#']");
  if (!anchor) return;
  const id = anchor.getAttribute("href");
  if (id.length < 2) return;
  const target = document.querySelector(id);
  if (!target) return;
  e.preventDefault();
  if (window.__lenis) {
    window.__lenis.scrollTo(target, { offset: -20 });
  } else {
    target.scrollIntoView({ behavior: "smooth" });
  }
});
