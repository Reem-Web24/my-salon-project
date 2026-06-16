document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.querySelector(".hamburger-menu");
  const closeMenu = document.querySelector(".close-menu");
  const navLinks = document.querySelector(".nav-links");

  // كود فتح القائمة
  if (hamburger) {
    hamburger.addEventListener("click", () => {
      navLinks.classList.add("active");
    });
  }

  // كود إغلاق القائمة
  if (closeMenu) {
    closeMenu.addEventListener("click", () => {
      navLinks.classList.remove("active");
    });
  }

  // إغلاق القائمة عند الضغط على أي رابط بداخلها
  if (navLinks) {
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
      });
    });
  }
});
