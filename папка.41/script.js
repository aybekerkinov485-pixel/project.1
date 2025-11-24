const colors = [];
let currentColorIndex = 0;
const swiper = new Swiper('.swiper', {
  direction: 'horizontal',
  loop: true,

  pagination: {
    el: '.swiper-pagination',
  },

  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

});

swiper.on("slideNextTransitionEnd", () => {
    currentColorIndex = (currentColorIndex + 1) % colors.length;
    document.body.style.background = colors[currentColorIndex];
})

swiper.on("slidePrevTransitionEnd", () => {
    currentColorIndex = (currentColorIndex - 1 + colors.length) % colors.length;
    document.body.style.background = colors[currentColorIndex];
})