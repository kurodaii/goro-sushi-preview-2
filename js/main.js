/**
 * GORO SUSHI — Navegación Rápida de Carta y WhatsApp Oficial
 */
const GORO_CONFIG = {
  whatsappNumber: "56929442623"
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
});
