
document.addEventListener("DOMContentLoaded", () => {

  const menuToggle = document.querySelector(".menu-toggle");
  const mainNav = document.querySelector(".main-nav");

  if (menuToggle && mainNav) {

      menuToggle.addEventListener("click", () => {

          const isOpen = mainNav.classList.toggle("open");

          menuToggle.setAttribute("aria-expanded", isOpen);
          menuToggle.textContent = isOpen ? "✕" : "☰";

      });

      mainNav.querySelectorAll("a").forEach(link => {

          link.addEventListener("click", () => {

              mainNav.classList.remove("open");

              menuToggle.setAttribute("aria-expanded", "false");
              menuToggle.textContent = "☰";

          });

      });

  }

});
