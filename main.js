// Animación de barras de progreso cuando entran en viewport
const observerOptions = {
  threshold: 0.5,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function (entries) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const progressBars = entry.target.querySelectorAll('.progress-bar');
      progressBars.forEach(bar => {
        bar.style.width = bar.getAttribute('aria-valuenow') + '%';
      });
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observar la sección de habilidades
const habilidadesSection = document.querySelector('.seccion-habilidades');
if (habilidadesSection) {
  // Inicializar barras en 0
  document.querySelectorAll('.progress-bar').forEach(bar => {
    bar.style.width = '0%';
  });
  observer.observe(habilidadesSection);
}

// Smooth scroll para navegación
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Script para el carrusel responsive
// Ajustar el carrusel en dispositivos móviles
function adjustCarousel() {
  const width = window.innerWidth;
  const carouselItems = document.querySelectorAll('#proyectosCarrusel .carousel-item .col-lg-4');

  if (width < 768) {
    // En móvil, mostrar 1 tarjeta a la vez
    carouselItems.forEach(item => {
      item.className = 'col-12';
    });
  } else if (width < 992) {
    // En tablet, mostrar 2 tarjetas a la vez
    carouselItems.forEach(item => {
      item.className = 'col-md-6';
    });
  } else {
    // En desktop, mostrar 3 tarjetas a la vez
    carouselItems.forEach(item => {
      item.className = 'col-lg-4';
    });
  }
}

// Ejecutar al cargar y al redimensionar
window.addEventListener('load', adjustCarousel);
window.addEventListener('resize', adjustCarousel);