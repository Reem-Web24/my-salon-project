// document.addEventListener("DOMContentLoaded", () => {
//   const slides = document.querySelectorAll(".hero-slide");
//   const dots = document.querySelectorAll(".dot");
//   const prevBtn = document.querySelector(".prev-arrow");
//   const nextBtn = document.querySelector(".next-arrow");
//   let currentIndex = 0;
//   let arrowsVisible = false;

//   // مفتاح جديد للتحكم بالحركة التلقائية
//   let isAutoPlaying = true;

//   function updateUI(index) {
//     slides.forEach((slide, i) => {
//       slide.classList.toggle("active", i === index);
//       if (dots[i]) dots[i].classList.toggle("active", i === index);
//     });

//     if (index >= 1) arrowsVisible = true;
//     if (arrowsVisible) {
//       prevBtn.style.display = "flex";
//       nextBtn.style.display = "flex";
//     }
//   }

//   function nextSlide() {
//     currentIndex = (currentIndex + 1) % slides.length;
//     updateUI(currentIndex);
//   }

//   // تشغيل الحركة التلقائية
//   let slideInterval = setInterval(() => {
//     if (isAutoPlaying) nextSlide();
//   }, 4000);

//   // دالة لإيقاف الحركة نهائياً
//   const stopAutoPlay = () => {
//     if (isAutoPlaying) {
//       clearInterval(slideInterval);
//       isAutoPlaying = false; // تثبيت الحالة للإيقاف
//     }
//   };

//   // التحكم بالأسهم (عند الضغط، يتم إيقاف الحركة للأبد)
//   nextBtn.addEventListener("click", () => {
//     stopAutoPlay();
//     nextSlide();
//   });

//   prevBtn.addEventListener("click", () => {
//     stopAutoPlay();
//     currentIndex = (currentIndex - 1 + slides.length) % slides.length;
//     updateUI(currentIndex);
//   });

//   // اختياري: إذا أردتِ إيقاف الحركة أيضاً عند الضغط على الأشرطة
//   dots.forEach((dot, index) => {
//     dot.addEventListener("click", () => {
//       stopAutoPlay();
//       currentIndex = index;
//       updateUI(currentIndex);
//     });
//   });
// });
// window.addEventListener("scroll", () => {
//   const banner = document.querySelector(".promo-banner");
//   const navbar = document.querySelector(".navbar");
//   const logoImg = document.querySelector(".logo img");

//   if (window.scrollY > 50) {
//     banner.style.display = "none"; // إخفاء الشريط
//     navbar.style.top = "0";
//     logoImg.style.height = "60px"; // تصغير اللوجو قليلاً عند النزول
//   } else {
//     banner.style.display = "block"; // إظهار الشريط عند العودة للأعلى
//     navbar.style.top = "0";
//     logoImg.style.height = "80px"; // إرجاع حجم اللوجو
//   }
// });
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

// تفعيلها مرة عند تحميل الصفحة للتأكد من ظهور ما هو في أول الشاشة
revealSections();
const hamburger = document.querySelector(".hamburger-menu");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  hamburger.classList.toggle("active");
});
const closeBtn = document.querySelector(".close-menu");
closeBtn.addEventListener("click", () => {
  navLinks.classList.remove("active");
  hamburger.classList.remove("active");
});
