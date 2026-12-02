// پیدا کردن همه اتحاد ها
const slides = document.querySelectorAll(".nav-item");
let currentSlide = 0;

// تابع عوض کردن اتحاد ها
function showSlide() {
    slides.forEach(slide => slide.classList.remove("active"));
    slides[currentSlide].classList.add("active");
    currentSlide++;
    if (currentSlide === slides.length) {
        currentSlide = 0;
    }
}

// اولین اتحاد نمایش داده بشه
showSlide();

// هر 3 ثانیه اتحاد عوض بشه
setInterval(showSlide, 3000)