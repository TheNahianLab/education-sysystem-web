    const track = document.getElementById('testimonialTrack');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const dots = document.querySelectorAll('.dot');
    
    let currentIndex = 0;
    let autoPlayInterval;
    let touchStartX = 0;
    let touchEndX = 0;
    let isDragging = false;

    // Get number of cards and calculate items per view
    const totalCards = document.querySelectorAll('.testimonial-card').length;
    let itemsPerView = 3;

    function updateItemsPerView() {
      if (window.innerWidth < 768) {
        itemsPerView = 1;
      } else if (window.innerWidth < 1024) {
        itemsPerView = 2;
      } else {
        itemsPerView = 3;
      }
    }

    function updateSlider() {
      const cardWidth = 100 / itemsPerView;
      const offset = -currentIndex * cardWidth;
      track.style.transform = `translateX(${offset}%)`;
      
      // Update dots
      dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentIndex);
      });
    }

    function nextSlide() {
      currentIndex = (currentIndex + 1) % (totalCards - itemsPerView + 1);
      updateSlider();
      resetAutoPlay();
    }

    function prevSlide() {
      currentIndex = (currentIndex - 1 + (totalCards - itemsPerView + 1)) % (totalCards - itemsPerView + 1);
      updateSlider();
      resetAutoPlay();
    }

    function goToSlide(index) {
      currentIndex = Math.min(index, totalCards - itemsPerView);
      updateSlider();
      resetAutoPlay();
    }

    function startAutoPlay() {
      autoPlayInterval = setInterval(nextSlide, 5000);
    }

    function resetAutoPlay() {
      clearInterval(autoPlayInterval);
      startAutoPlay();
    }

    // Event Listeners
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);

    dots.forEach(dot => {
      dot.addEventListener('click', () => {
        goToSlide(parseInt(dot.dataset.index));
      });
    });

    // Touch/Swipe Support
    track.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
      isDragging = true;
    });

    track.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      isDragging = false;
      handleSwipe();
    });

    function handleSwipe() {
      const swipeThreshold = 50;
      const diff = touchStartX - touchEndX;

      if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
          nextSlide();
        } else {
          prevSlide();
        }
      }
    }

    // Mouse drag support
    let isMouseDown = false;
    let mouseStartX = 0;

    track.addEventListener('mousedown', (e) => {
      isMouseDown = true;
      mouseStartX = e.clientX;
    });

    track.addEventListener('mousemove', (e) => {
      if (!isMouseDown) return;
      track.style.cursor = 'grabbing';
    });

    track.addEventListener('mouseup', (e) => {
      if (!isMouseDown) return;
      isMouseDown = false;
      track.style.cursor = 'grab';
      
      const diff = mouseStartX - e.clientX;
      if (Math.abs(diff) > 50) {
        if (diff > 0) {
          nextSlide();
        } else {
          prevSlide();
        }
      }
    });

    // Responsive handling
    window.addEventListener('resize', () => {
      updateItemsPerView();
      currentIndex = Math.min(currentIndex, totalCards - itemsPerView);
      updateSlider();
    });

    // Initialize
    updateItemsPerView();
    updateSlider();
    startAutoPlay();