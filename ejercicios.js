// Inicializa el comportamiento del landing page cuando el DOM ya está cargado.
document.addEventListener('DOMContentLoaded', () => {
  // Elementos principales del hero y del menú.
  const hero = document.getElementById('hero');
  const dotsContainer = document.getElementById('carouselDots');
  const heroBadge = document.getElementById('heroBadge');
  const heroTitle = document.getElementById('heroTitle');
  const heroSubtitle = document.getElementById('heroSubtitle');
  const menuToggle = document.getElementById('menuToggle');
  const menuPanel = document.getElementById('menuPanel');

  if (!hero || !dotsContainer || !heroBadge || !heroTitle || !heroSubtitle || !menuToggle || !menuPanel) {
    return;
  }

  // Datos usados para cambiar el contenido del hero automáticamente.
  const slides = [
    {
      image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1400&q=80',
      badge: 'Información institucional',
      title: 'Bienvenidos a la Plataforma Ciudadana Inteligente',
      subtitle: 'Consulta eventos, noticias, servicios y contenidos institucionales de forma rápida, organizada y accesible para todos.'
    },
    {
      image: 'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1400&q=80',
      badge: 'Eventos y cultura',
      title: 'Participa en actividades comunitarias y culturales',
      subtitle: 'Descubre talleres, festivales, exposiciones y actividades para toda la comunidad.'
    },
    {
      image: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1400&q=80',
      badge: 'Servicios digitales',
      title: 'Accede a trámites y servicios de forma sencilla',
      subtitle: 'Gestiona tus solicitudes y conoce los servicios disponibles desde cualquier lugar.'
    }
  ];

  let currentSlide = 0;

  // Crea los puntos que permiten cambiar la imagen del hero.
  function renderDots() {
    slides.forEach((_, index) => {
      const dot = document.createElement('button');
      dot.className = 'dot';
      dot.setAttribute('aria-label', `Ir a la imagen ${index + 1}`);
      dot.addEventListener('click', () => {
        currentSlide = index;
        updateHero();
      });
      dotsContainer.appendChild(dot);
    });
  }

  // Actualiza el contenido visual del hero según la imagen seleccionada.
  function updateHero() {
    const slide = slides[currentSlide];
    hero.style.backgroundImage = `url('${slide.image}')`;
    heroBadge.textContent = slide.badge;
    heroTitle.textContent = slide.title;
    heroSubtitle.textContent = slide.subtitle;

    const dots = dotsContainer.querySelectorAll('.dot');
    dots.forEach((dot, index) => {
      dot.classList.toggle('active', index === currentSlide);
    });
  }

  // Cambia al siguiente slide automáticamente.
  function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    updateHero();
  }

  // Abre y cierra el menú hamburguesa.
  menuToggle.addEventListener('click', (event) => {
    event.stopPropagation();
    menuToggle.classList.toggle('active');
    menuPanel.classList.toggle('open');
  });

  // Cierra el menú si el usuario hace clic fuera.
  document.addEventListener('click', (event) => {
    if (!menuPanel.contains(event.target) && !menuToggle.contains(event.target)) {
      menuToggle.classList.remove('active');
      menuPanel.classList.remove('open');
    }
  });

  renderDots();
  updateHero();
  setInterval(nextSlide, 5000);
});
