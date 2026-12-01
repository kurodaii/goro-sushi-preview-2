/**
 * GORO SUSHI — Navegación Rápida de Carta y WhatsApp Oficial
 */
const GORO_CONFIG = {
  whatsappNumber: "56929442623",
  reviewIntervalMs: 5600, // Una reseña cada 5,6 segundos (reseñas cortas)
  reviewExtraMsPerWord: 320, // Tiempo extra por palabra sobre el umbral (reseñas largas)
  reviewShortWords: 18, // Hasta esta cantidad de palabras se usa el intervalo base
  reviewMaxMs: 9500 // Tope máximo por reseña
};

document.addEventListener("DOMContentLoaded", () => {
  // 1. Sincronizar el botón único "Pedir aquí" con el WhatsApp oficial
  document.querySelectorAll(".js-wa-link").forEach((link) => {
    const text =
      link.getAttribute("data-wa-text") ||
      "Hola GORO Sushi, estuve revisando la carta en la web y quisiera hacer un pedido.";
    link.setAttribute("href", `https://wa.me/${GORO_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`);
  });

  // 2. Menú desplegable en móviles
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");

  if (navToggle && mainNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mainNav.querySelectorAll("a").forEach((anchor) => {
      anchor.addEventListener("click", () => {
        mainNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 3. Menú Carta Sticky: subrayado activo de categoría y centrado en móvil
  const menuSections = document.querySelectorAll("[data-menu-section]");
  const cartaTabs = document.querySelectorAll(".carta-tab");

  if (menuSections.length && cartaTabs.length && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            cartaTabs.forEach((tab) => {
              const isMatch = tab.getAttribute("data-target") === id;
              tab.classList.toggle("active", isMatch);
              if (isMatch) {
                tab.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
              }
            });
          }
        });
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0.05 }
    );

    menuSections.forEach((sec) => observer.observe(sec));
  }

  // 4. Reseñas de Google: carrusel 1 por 1 (cada 5,6 s)
  initReviewsSlider();

  // 5. Pétalos de sakura cayendo sobre la sección de reseñas
  initSakuraPetals();
});

/* ==========================================================================
   RESEÑAS — Carrusel automático con pausa (hover, foco, pestaña oculta, botón)
   ========================================================================== */
function initReviewsSlider() {
  const slider = document.getElementById("reviewsSlider");
  if (!slider) return;

  const slides = Array.from(slider.querySelectorAll("[data-review-slide]"));
  const ticks = Array.from(slider.querySelectorAll("[data-review-tick]"));
  const counter = document.getElementById("reviewsCurrent");
  const toggle = document.getElementById("reviewsToggle");
  const interval = GORO_CONFIG.reviewIntervalMs;
  if (slides.length < 2) return;

  // Cada reseña dura 5,6 s; las más largas reciben tiempo extra para poder leerse
  const durations = slides.map((slide) => {
    const words = (slide.querySelector(".review-quote")?.textContent || "").trim().split(/\s+/).length;
    const extra = Math.max(0, words - GORO_CONFIG.reviewShortWords) * GORO_CONFIG.reviewExtraMsPerWord;
    return Math.min(GORO_CONFIG.reviewMaxMs, interval + extra);
  });
  ticks.forEach((tick, i) => tick.style.setProperty("--review-interval", `${durations[i]}ms`));

  let index = 0;
  let timer = null;
  let remaining = durations[0];
  let startedAt = 0;
  let userPaused = false; // botón "Pausar"
  let hoverPaused = false; // cursor o foco dentro
  let offscreen = true; // sección fuera de pantalla
  let hidden = document.hidden;

  const pad = (n) => String(n).padStart(2, "0");

  function render() {
    slides.forEach((slide, i) => {
      const on = i === index;
      slide.classList.toggle("is-active", on);
      slide.setAttribute("aria-hidden", on ? "false" : "true");
    });
    ticks.forEach((tick, i) => {
      tick.classList.remove("is-active", "is-done");
      if (i < index) tick.classList.add("is-done");
    });
    // Reinicia la animación de progreso del tick activo
    void slider.offsetWidth;
    ticks[index].classList.add("is-active");
    if (counter) counter.textContent = pad(index + 1);
  }

  function schedule(ms) {
    clearTimeout(timer);
    remaining = ms;
    startedAt = performance.now();
    timer = setTimeout(() => {
      goTo((index + 1) % slides.length);
    }, ms);
  }

  function goTo(i) {
    index = i;
    render();
    schedule(durations[index]);
  }

  function isPaused() {
    return userPaused || hoverPaused || offscreen || hidden;
  }

  function pause() {
    if (timer) {
      clearTimeout(timer);
      timer = null;
      remaining = Math.max(0, remaining - (performance.now() - startedAt));
    }
    slider.classList.add("is-paused");
  }

  function resume() {
    if (isPaused()) return;
    slider.classList.remove("is-paused");
    if (!timer) schedule(remaining || durations[index]);
  }

  function sync() {
    isPaused() ? pause() : resume();
  }

  ticks.forEach((tick, i) => {
    tick.addEventListener("click", () => {
      if (i === index) return;
      goTo(i);
      sync();
    });
  });

  if (toggle) {
    toggle.addEventListener("click", () => {
      userPaused = !userPaused;
      toggle.textContent = userPaused ? "Reanudar" : "Pausar";
      toggle.setAttribute("aria-pressed", String(userPaused));
      slider.querySelector(".reviews-stage").setAttribute("aria-live", userPaused ? "polite" : "off");
      sync();
    });
  }

  slider.addEventListener("mouseenter", () => { hoverPaused = true; sync(); });
  slider.addEventListener("mouseleave", () => { hoverPaused = false; sync(); });
  slider.addEventListener("focusin", () => { hoverPaused = true; sync(); });
  slider.addEventListener("focusout", () => { hoverPaused = false; sync(); });
  document.addEventListener("visibilitychange", () => { hidden = document.hidden; sync(); });

  // Solo avanza mientras la sección es visible
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(
      (entries) => {
        offscreen = !entries[0].isIntersecting;
        sync();
      },
      { threshold: 0.25 }
    ).observe(slider);
  } else {
    offscreen = false;
  }

  render();
  sync();
}

/* ==========================================================================
   PÉTALOS DE SAKURA — Elementos CSS (transform/opacity en GPU).
   Se crean una sola vez; no hay trabajo de JS por fotograma.
   Todo se pausa cuando la sección no está visible.
   ========================================================================== */
function initSakuraPetals() {
  const host = document.getElementById("petals");
  const section = document.getElementById("resenas");
  if (!host || !section) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const variants = ["a", "a", "b", "b", "c", "d"];
  const rand = (min, max) => min + Math.random() * (max - min);

  function countForWidth(w) {
    if (w > 1024) return 20;
    if (w > 768) return 14;
    return 9; // celulares: pocos pétalos
  }

  function build() {
    const w = section.clientWidth;
    host.style.setProperty("--fall", `${section.clientHeight + 40}px`);
    host.textContent = "";
    if (reduceMotion) return;

    const frag = document.createDocumentFragment();
    const total = countForWidth(w);

    for (let i = 0; i < total; i++) {
      // ~60% nacen cerca de los cerezos laterales
      let x;
      if (Math.random() < 0.6) {
        const zone = Math.random() * 28;
        x = Math.random() < 0.5 ? zone : 100 - zone;
      } else {
        x = Math.random() * 100;
      }
      const dur = rand(9, 16);
      const petal = document.createElement("span");
      petal.className = `petal petal-${variants[(Math.random() * variants.length) | 0]}`;
      petal.style.cssText =
        `--x:${x.toFixed(1)}%;` +
        `--s:${rand(8, 15).toFixed(1)}px;` +
        `--d:${dur.toFixed(1)}s;` +
        `--delay:-${rand(0, dur).toFixed(1)}s;` + // arrancan ya repartidos en pantalla
        `--drift:${((x < 50 ? 1 : -1) * rand(20, 120)).toFixed(0)}px;` +
        `--sway:${rand(10, 26).toFixed(0)}px;` +
        `--rot:${rand(25, 80).toFixed(0)}deg;` +
        `--sd:${rand(2.2, 4.2).toFixed(1)}s;` +
        `--o:${rand(0.5, 0.9).toFixed(2)}`;
      petal.appendChild(document.createElement("i"));
      frag.appendChild(petal);
    }
    host.appendChild(frag);
  }

  build();

  // Solo reconstruye si cambia el ancho (evita trabajo por la barra del navegador móvil)
  let lastW = section.clientWidth;
  let t;
  window.addEventListener("resize", () => {
    clearTimeout(t);
    t = setTimeout(() => {
      const w = section.clientWidth;
      if (w !== lastW) {
        lastW = w;
        build();
      } else {
        host.style.setProperty("--fall", `${section.clientHeight + 40}px`);
      }
    }, 250);
  });

  // Pausa total (cerezos + pétalos) fuera de pantalla o con la pestaña oculta
  let inView = false;
  const sync = () => section.classList.toggle("is-live", inView && !document.hidden);

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(
      (entries) => {
        inView = entries[0].isIntersecting;
        sync();
      },
      { rootMargin: "80px 0px" }
    ).observe(section);
  } else {
    inView = true;
    sync();
  }
  document.addEventListener("visibilitychange", sync);
}
