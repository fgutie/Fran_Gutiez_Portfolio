document.addEventListener('DOMContentLoaded', () => {
  // Smooth scroll para navegación y CTA
  document.querySelectorAll('.nav__link, .hero__cta').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      if (targetSection) {
        targetSection.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // Navegación activa al hacer scroll
  let lastScrollTop = 0;
  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + 100;
    const sections = document.querySelectorAll('section[id]');
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        document.querySelectorAll('.nav__link').forEach(link => {
          link.classList.remove('active');
        });
        const activeLink = document.querySelector(`.nav__link[href="#${section.id}"]`);
        if (activeLink) activeLink.classList.add('active');
      }
    });

    // Header sticky effect
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
      header.classList.add('header--scrolled');
    } else {
      header.classList.remove('header--scrolled');
    }
  });

  // Animaciones al hacer scroll (Intersection Observer)
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
      }
    });
  }, observerOptions);

  document.querySelectorAll('.card, .skills-column, .about__grid > div').forEach(el => {
    observer.observe(el);
  });

  console.log('Portfolio cargado correctamente');
});
