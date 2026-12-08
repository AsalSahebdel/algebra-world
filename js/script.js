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

// select elements //
const menuBtn = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector(".mobile-menu");
const closeBtn = document.querySelector(".close-menu");
const overlay = document.querySelector(".overlay");

// open mobile menu //
menuBtn.addEventListener("click", () => {
    mobileMenu.classList.add("active");
    overlay.classList.add("active");
});

// close mobile menu //
closeBtn.addEventListener("click", () => {
    mobileMenu.classList.remove("active");
    overlay.classList.remove("active");
})

// close mobile menu by clicking objects //

const mobileLinks =
    document.querySelectorAll(".mobile-menu a");

mobileLinks.forEach(link => {
    link.addEventListener("click", () => {
        mobileMenu.classList.remove("active");
        overlay.classList.remove("active");
    });
});

// close menu by clicking overlay
overlay.addEventListener("click", () => {
    mobileMenu.classList.remove("active");
    overlay.classList.remove("active");
});