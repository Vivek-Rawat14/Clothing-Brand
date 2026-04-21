if (typeof window !== "undefined") {

  window.addEventListener("load", () => {

    const slides = document.querySelectorAll(".slide");
    const dotsContainer = document.querySelector(".dots");
    const nextBtn = document.querySelector(".next");
    const prevBtn = document.querySelector(".prev");

    if (!slides.length || !dotsContainer || !nextBtn || !prevBtn) return;

    // 🔥 Prevent duplicate dots
    dotsContainer.innerHTML = "";

    let index = 0;

    slides.forEach((_, i) => {
      const dot = document.createElement("span");
      dot.onclick = () => goToSlide(i);
      dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll(".dots span");

    function updateSlides() {
      slides.forEach(s => s.classList.remove("active"));
      dots.forEach(d => d.classList.remove("active"));

      slides[index].classList.add("active");
      dots[index].classList.add("active");
    }

    function goToSlide(i) {
      index = i;
      updateSlides();
    }

    function nextSlide() {
      index = (index + 1) % slides.length;
      updateSlides();
    }

    function prevSlide() {
      index = (index - 1 + slides.length) % slides.length;
      updateSlides();
    }

    nextBtn.onclick = nextSlide;
    prevBtn.onclick = prevSlide;

    updateSlides();

  });

}