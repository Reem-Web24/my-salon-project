document.addEventListener("DOMContentLoaded", function () {
  // 1. كود المنيو (القائمة الجانبية)
  // داخل الـ DOMContentLoaded
  const hamburger = document.getElementById("hamburger");
  const closeBtn = document.getElementById("close-hamburger"); // تعريف زر الإغلاق
  const navLinks = document.querySelector(".nav-links");

  // فتح المنيو
  hamburger.addEventListener("click", () => {
    navLinks.classList.add("active");
  });

  // إغلاق المنيو (سواء بضغط X أو الضغط على أي رابط)
  const closeFunction = () => {
    navLinks.classList.remove("active");
  };

  closeBtn.addEventListener("click", closeFunction);

  // إغلاق المنيو عند الضغط على أي رابط
  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", closeFunction);
  });
});

// 2. فحص حالة الصالون
function checkStatus() {
  const now = new Date();
  const hour = now.getHours();
  const statusContainer = document.getElementById("status-container");
  if (statusContainer) {
    if (hour >= 14 && hour < 22) {
      statusContainer.innerHTML =
        '<span class="status-badge open">● نحن نستقبل الزوار الآن</span>';
    } else {
      statusContainer.innerHTML =
        '<span class="status-badge closed">● الصالون مغلق حالياً</span>';
    }
  }
}
checkStatus();

// 3. تأكيد فتح الخرائط
const locationBtn = document.querySelector(".btn-location");
if (locationBtn) {
  locationBtn.addEventListener("click", function (e) {
    const confirmVisit = confirm(
      "سيتم فتح خرائط جوجل، هل تودين معرفة أسرع طريق للوصول إلينا؟",
    );
    if (!confirmVisit) {
      e.preventDefault();
    }
  });
}

// 4. تأثير الظهور التدريجي
const card = document.querySelector(".booking-card");
const img = document.querySelector(".image-section");
if (card && img) {
  card.style.opacity = "0";
  card.style.transform = "translateX(50px)";
  img.style.opacity = "0";
  img.style.transform = "translateX(-50px)";

  setTimeout(() => {
    card.style.transition = "all 1s ease";
    card.style.opacity = "1";
    card.style.transform = "translateX(0)";
    img.style.transition = "all 1s ease";
    img.style.opacity = "1";
    img.style.transform = "translateX(0)";
  }, 300);
}
