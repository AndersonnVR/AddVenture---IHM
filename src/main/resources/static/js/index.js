document.addEventListener("DOMContentLoaded", function () {
    
    // 1. Fade-in animation on scroll
    const fadeElements = document.querySelectorAll(".fade-in");
  
    const fadeInObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = entry.target.getAttribute("data-delay") || 0;
            setTimeout(() => {
              entry.target.classList.add("active");
            }, delay);
            // Opcional: Descomentar si solo quieres que se animen una vez
            // fadeInObserver.unobserve(entry.target); 
          }
        });
      },
      { threshold: 0.1 }
    );
  
    fadeElements.forEach((element) => {
      fadeInObserver.observe(element);
    });

    // 2. Infinite Carousel Logic para Logros
    setupInfiniteCarousel();

});

function setupInfiniteCarousel() {
    const track = document.querySelector('.carousel-track');
    if (!track) return;

    // Clonamos todo el contenido original del track
    const originalItems = track.innerHTML;
    
    // Lo pegamos al final para crear la ilusión de continuidad infinita
    track.innerHTML = originalItems + originalItems;
}