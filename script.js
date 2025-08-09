document.addEventListener('DOMContentLoaded', () => {
  const track = document.querySelector('.carousel-track');
  const slides = Array.from(track.children);
  const nextBtn = document.querySelector('.carousel-btn.next');
  const prevBtn = document.querySelector('.carousel-btn.prev');
  const dotsNav = document.querySelector('.carousel-dots');

  let currentIndex = 0;
  let autoSlideInterval;
  let autoSlideTimeout;

  // Crear dots
  slides.forEach((_, idx) => {
    const dot = document.createElement('span');
    dot.classList.add('carousel-dot');
    if (idx === 0) dot.classList.add('active');
    dot.addEventListener('click', () => {
      goToSlide(idx);
      resetAutoSlideWithDelay();
    });
    dotsNav.appendChild(dot);
  });

  function updateDots() {
    dotsNav.querySelectorAll('.carousel-dot').forEach((dot, idx) => {
      dot.classList.toggle('active', idx === currentIndex);
    });
  }

  function goToSlide(idx) {
    const slideWidth = track.parentElement.getBoundingClientRect().width;
    track.style.transform = `translateX(-${slideWidth * idx}px)`;
    currentIndex = idx;
    updateDots();
  }

  function nextSlide() {
    goToSlide((currentIndex + 1) % slides.length);
  }

  function prevSlide() {
    goToSlide((currentIndex - 1 + slides.length) % slides.length);
  }

  nextBtn.addEventListener('click', () => {
    nextSlide();
    resetAutoSlideWithDelay();
  });

  prevBtn.addEventListener('click', () => {
    prevSlide();
    resetAutoSlideWithDelay();
  });

  window.addEventListener('resize', () => goToSlide(currentIndex));

  function startAutoSlide() {
    autoSlideInterval = setInterval(nextSlide, 5000);
  }

  function resetAutoSlideWithDelay() {
    clearInterval(autoSlideInterval);
    clearTimeout(autoSlideTimeout);
    autoSlideTimeout = setTimeout(startAutoSlide, 2000);
  }

  track.parentElement.addEventListener('mouseenter', () => clearInterval(autoSlideInterval));
  track.parentElement.addEventListener('mouseleave', startAutoSlide);

  goToSlide(0);
  startAutoSlide();
});