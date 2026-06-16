window.addEventListener("scroll", function () {
  var navbar = document.querySelector(".navbar-inside");
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});
// ظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظ
document.addEventListener("DOMContentLoaded", () => {
  // نحدد جميع الصور التي تحمل كلاس service-img
  const images = document.querySelectorAll(".service-img");

  images.forEach((img) => {
    // قراءة قائمة الصور من الـ HTML
    const imageList = JSON.parse(img.getAttribute("data-images"));
    let currentIndex = 0;

    // تغيير الصورة كل 3 ثواني
    setInterval(() => {
      currentIndex = (currentIndex + 1) % imageList.length;

      // تأثير التلاشي
      img.style.opacity = "0";

      setTimeout(() => {
        img.src = imageList[currentIndex];
        img.style.opacity = "1";
      }, 500); // وقت التبديل
    }, 3000); // وقت العرض (3000 ملي ثانية = 3 ثواني)
  });
});
// ظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظ

// 1. منطق النجوم التفاعلية
const stars = document.querySelectorAll(".star");
const ratingInput = document.getElementById("ratingValue");

stars.forEach((star) => {
  star.addEventListener("click", () => {
    const value = star.getAttribute("data-value");
    ratingInput.value = value;
    stars.forEach((s) => s.classList.remove("active"));
    for (let i = 0; i < value; i++) {
      stars[i].classList.add("active");
    }
  });
});

// 2. بيانات الآراء
const testimonialData = [
  {
    text: "عملت لي استشوار ويفي ايدها خفيفه وماتحرق الشعر تسلم ايدها.",
    author: "- ملكه حداد",
  },
  {
    text: "روحه حلوه وايدها حلوه عملت لي تنظيف فروة الخيال راح اعتمدها.",
    author: "- ساره",
  },
  {
    text: "تجربة استثنائية! الديكور البنفسجي مريح جداً والتعامل راقي.",
    author: "- سارة الأحمد",
  },
  {
    text: "أفضل صالون تعاملت معه، دقة في المواعيد واحترافية عالية.",
    author: "- نورة محمد",
  },
];

let currentIndex = 0;

function updateBoxes() {
  const box1 = document.getElementById("box1");
  const box2 = document.getElementById("box2");

  // 1. تحريك البوكسات لليسار (خروج) مع تلاشي
  box1.style.transform = "translateX(-50px)";
  box1.style.opacity = "0";
  box2.style.transform = "translateX(-50px)";
  box2.style.opacity = "0";

  setTimeout(() => {
    // 2. تحديث البيانات (بينما هي مختفية)
    box1.querySelector(".testimonial-text").innerText =
      `"${testimonialData[currentIndex].text}"`;
    box1.querySelector(".testimonial-author").innerText =
      testimonialData[currentIndex].author;

    let nextIndex = (currentIndex + 1) % testimonialData.length;
    box2.querySelector(".testimonial-text").innerText =
      `"${testimonialData[nextIndex].text}"`;
    box2.querySelector(".testimonial-author").innerText =
      testimonialData[nextIndex].author;

    // 3. إعادة تموضع البوكسات في جهة اليمين (استعداداً للدخول)
    box1.style.transform = "translateX(50px)";
    box2.style.transform = "translateX(50px)";

    // 4. إظهارها وهي تدخل من اليمين للمنتصف
    setTimeout(() => {
      box1.style.transform = "translateX(0)";
      box1.style.opacity = "1";
      box2.style.transform = "translateX(0)";
      box2.style.opacity = "1";
    }, 50);

    currentIndex = (currentIndex + 2) % testimonialData.length;
  }, 800);
}

// تشغيل التغيير التلقائي كل 5 ثواني
setInterval(updateBoxes, 5000);
updateBoxes(); // تشغيل فوري عند التحميل

// 3. إرسال النموذج
document.getElementById("feedbackForm").addEventListener("submit", (e) => {
  e.preventDefault();
  if (ratingInput.value === "0") {
    alert("الرجاء اختيار التقييم بالنجوم أولاً!");
    return;
  }
  alert("شكراً لكِ! تم استلام رأيك بنجاح.");
  e.target.reset();
  stars.forEach((s) => s.classList.remove("active"));
});
// دالة مراقبة التمرير للسكاشن
function revealSections() {
  const reveals = document.querySelectorAll(".reveal");

  reveals.forEach((section) => {
    const windowHeight = window.innerHeight;
    const sectionTop = section.getBoundingClientRect().top;
    const revealPoint = 150; // المسافة التي يبدأ عندها الظهور

    if (sectionTop < windowHeight - revealPoint) {
      section.classList.add("active");
    }
  });
}

// تفعيل الدالة عند التمرير
window.addEventListener("scroll", revealSections);

function topFunction() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}
window.addEventListener("scroll", function () {
  const backToTopBtn = document.getElementById("backToTopBtn");
  if (window.scrollY > 300) {
    backToTopBtn.classList.add("show");
  } else {
    backToTopBtn.classList.remove("show");
  }
});
