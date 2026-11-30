document.addEventListener('DOMContentLoaded', () => {
  const sliderImages = [
    {
      src: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=500&q=80',
      alt: 'Latte art y pan'
    },
    {
      src: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=500&q=80',
      alt: 'Vaso Émile Café Mirador'
    },
    {
      src: 'https://images.unsplash.com/photo-1585464231875-d9ef1f5ad396?auto=format&fit=crop&w=500&q=80',
      alt: 'Monumento a la Revolución'
    },
    {
      src: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=500&q=80',
      alt: 'Preparación de café filtrado'
    },
    {
      src: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=500&q=80',
      alt: 'Ambiente interior cafetería'
    }
  ];

  const slideElements = document.querySelectorAll('#sliderTrack .slide img');
  const dots = document.querySelectorAll('#sliderDots .dot');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');

  let currentIndex = 1;

  function renderSlider() {
    const total = sliderImages.length;

    slideElements.forEach((imgEl, slot) => {
      const imgIndex = (currentIndex - 1 + slot + total) % total;
      imgEl.style.opacity = '0.35';

      setTimeout(() => {
        imgEl.src = sliderImages[imgIndex].src;
        imgEl.alt = sliderImages[imgIndex].alt;
        imgEl.style.opacity = '1';
      }, 120);
    });

    dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === currentIndex);
    });
  }

  nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % sliderImages.length;
    renderSlider();
  });

  prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + sliderImages.length) % sliderImages.length;
    renderSlider();
  });

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      currentIndex = parseInt(dot.getAttribute('data-index'), 10);
      renderSlider();
    });
  });
});
