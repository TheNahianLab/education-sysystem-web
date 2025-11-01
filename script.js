
		
		
		
		
document.addEventListener("DOMContentLoaded", function () {
  const carouselWrapper = document.getElementById("carouselWrapper");
  const cards = document.querySelectorAll(".carousel-card");
  const totalCards = cards.length;
  const indicatorsContainer = document.getElementById("indicators");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");

  let currentIndex = 0;
  const cardsPerView = window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1;

  // Create indicators dynamically
  for (let i = 0; i < Math.ceil(totalCards / cardsPerView); i++) {
    const dot = document.createElement("div");
    dot.className =
      "w-3 h-3 rounded-full bg-blue-300 hover:bg-blue-500 cursor-pointer transition";
    if (i === 0) dot.classList.add("bg-blue-500");
    dot.dataset.index = i;
    indicatorsContainer.appendChild(dot);
  }

  const dots = document.querySelectorAll("#indicators div");

  function updateCarousel() {
    const offset = -(currentIndex * 100);
    carouselWrapper.style.transform = `translateX(${offset}%)`;
    carouselWrapper.style.transition = "transform 0.6s ease-in-out";

    dots.forEach((dot, index) => {
      dot.classList.toggle("bg-blue-500", index === currentIndex);
      dot.classList.toggle("bg-blue-300", index !== currentIndex);
    });
  }

  // Next button
  nextBtn.addEventListener("click", () => {
    if (currentIndex < Math.ceil(totalCards / cardsPerView) - 1) {
      currentIndex++;
    } else {
      currentIndex = 0;
    }
    updateCarousel();
  });

  // Prev button
  prevBtn.addEventListener("click", () => {
    if (currentIndex > 0) {
      currentIndex--;
    } else {
      currentIndex = Math.ceil(totalCards / cardsPerView) - 1;
    }
    updateCarousel();
  });

  // Dot click
  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      currentIndex = parseInt(dot.dataset.index);
      updateCarousel();
    });
  });

  // Auto slide
  setInterval(() => {
    nextBtn.click();
  }, 5000);

  // Responsive recalculation
  window.addEventListener("resize", () => {
    location.reload();
  });
});






		
		
		
		
		
		
		


