// 1. فتح وإغلاق قائمة الموبايل
const menuBtn = document.getElementById("menu-btn");
const mainNav = document.getElementById("main-nav");

if (menuBtn && mainNav) {
  menuBtn.addEventListener("click", function () {
    mainNav.classList.toggle("open");
  });
}

// 2. فلترة الحلقات حسب التصنيف في صفحة الحلقات
const filterButtons = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".card");

if (filterButtons.length > 0 && cards.length > 0) {
  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      // إزالة active من كل الأزرار وإضافتها للزر المضغوط
      filterButtons.forEach(function (b) {
        b.classList.remove("active");
      });
      btn.classList.add("active");

      const category = btn.getAttribute("data-category");

      cards.forEach(function (card) {
        const cardCategory = card.getAttribute("data-category");
        if (category === "all" || cardCategory === category) {
          card.style.display = "block";
        } else {
          card.style.display = "none";
        }
      });
    });
  });
}

// 3. رسالة تأكيد عند إرسال نموذج التواصل
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    formStatus.textContent = "تم استلام رسالتك بنجاح، شكراً لمشاركتك!";
    contactForm.reset();
  });
}
