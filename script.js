const swiper = new Swiper('.swiper', {
  effect: "coverflow",
  grabCursor: true,
  centeredSlides: true,
  slidesPerView: 2,  
  speed: 800,
  coverflowEffect: {
    rotate: 0,   // flat effect
    stretch: 0,
    depth: 300,
    modifier: 1,
    slideShadows: false,
  },
  loop: true,

  // Navigation arrows
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },

  // Pagination dots
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },

  // Autoplay
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },
});