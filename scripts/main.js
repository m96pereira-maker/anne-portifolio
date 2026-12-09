const revealElements = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries, observerInstance) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add('is-visible');
        observerInstance.unobserve(entry.target);
      });
    },
    {
      threshold: 0.18,
      rootMargin: '0px 0px -8% 0px',
    },
  );

  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add('is-visible'));
}

const yearElement = document.querySelector('[data-year]');
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Services tabs
document.addEventListener('DOMContentLoaded', () => {
  const tabs = document.querySelectorAll('.services-tab');
  const panels = document.querySelectorAll('.services-panel');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const targetTab = tab.dataset.tab;

      tabs.forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      panels.forEach((p) => {
        p.classList.remove('is-active');
        p.hidden = true;
      });

      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');

      const targetPanel = document.getElementById(`panel-${targetTab}`);
      if (targetPanel) {
        targetPanel.classList.add('is-active');
        targetPanel.hidden = false;
      }
    });

    // Keyboard support
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        tab.click();
      }
    });
  });
});

// Services carousel horizontal scroll
document.addEventListener('DOMContentLoaded', () => {
  const carousels = document.querySelectorAll('.services-carousel');

  carousels.forEach((carousel) => {
    const track = carousel.querySelector('.services-carousel__track');
    const btnPrev = carousel.querySelector('.services-carousel__btn--prev');
    const btnNext = carousel.querySelector('.services-carousel__btn--next');

    if (!track || !btnPrev || !btnNext) return;

    const scrollAmount = () => {
      const card = track.querySelector('.service-card');
      if (!card) return 320;
      const style = getComputedStyle(card);
      const gap = parseInt(getComputedStyle(track).gap) || 18;
      return card.offsetWidth + gap;
    };

    btnPrev.addEventListener('click', () => {
      track.scrollBy({ left: -scrollAmount(), behavior: 'smooth' });
    });

    btnNext.addEventListener('click', () => {
      track.scrollBy({ left: scrollAmount(), behavior: 'smooth' });
    });

    // Keyboard navigation for carousel
    track.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        track.scrollBy({ left: -scrollAmount(), behavior: 'smooth' });
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        track.scrollBy({ left: scrollAmount(), behavior: 'smooth' });
      }
    });

    // Update button visibility based on scroll position
    const updateButtons = () => {
      const maxScroll = track.scrollWidth - track.clientWidth;
      btnPrev.style.opacity = track.scrollLeft > 10 ? '1' : '0';
      btnPrev.style.pointerEvents = track.scrollLeft > 10 ? 'auto' : 'none';
      btnNext.style.opacity = track.scrollLeft < maxScroll - 10 ? '1' : '0';
      btnNext.style.pointerEvents = track.scrollLeft < maxScroll - 10 ? 'auto' : 'none';
    };

    track.addEventListener('scroll', updateButtons, { passive: true });
    window.addEventListener('resize', updateButtons);

    // Touch/swipe support
    let startX = 0;
    let startScrollLeft = 0;
    let isDragging = false;

    track.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      isDragging = true;
      startX = e.clientX;
      startScrollLeft = track.scrollLeft;
      track.style.cursor = 'grabbing';
      track.setPointerCapture(e.pointerId);
    });

    track.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - startX;
      track.scrollLeft = startScrollLeft - dx;
    });

    track.addEventListener('pointerup', () => {
      isDragging = false;
      track.style.cursor = 'grab';
    });

    track.addEventListener('pointerleave', () => {
      isDragging = false;
      track.style.cursor = 'grab';
    });

    track.style.cursor = 'grab';
    updateButtons();
  });
});

// Image fallback for service cards and spa eventos
document.addEventListener('DOMContentLoaded', () => {
  const serviceImages = document.querySelectorAll('.service-card__image img[data-fallback], .spa-evento__image img[data-fallback]');

  serviceImages.forEach((img) => {
    img.addEventListener('error', function handleError() {
      // Prevent infinite loop if fallback also fails
      if (this.dataset.fallbackAttempted) return;
      this.dataset.fallbackAttempted = 'true';

      const fallbackSrc = this.dataset.fallback;
      if (fallbackSrc) {
        this.src = fallbackSrc;
        this.alt = 'Logotipo Anne Patrocínio';
      }
    });

    // Also handle case where image src is empty or invalid from start
    if (!img.src || img.src === window.location.href) {
      const fallbackSrc = img.dataset.fallback;
      if (fallbackSrc) {
        img.src = fallbackSrc;
        img.alt = 'Logotipo Anne Patrocínio';
      }
    }
  });
});

// CTA form: abre WhatsApp com mensagem pré-preenchida
document.addEventListener('DOMContentLoaded', () => {
  const ctaForm = document.querySelector('.cta__form');
  if (!ctaForm) return;

  ctaForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('cta-name').value.trim();
    const phone = document.getElementById('cta-phone').value.trim();
    const message = document.getElementById('cta-msg').value.trim();

    let text = 'Olá, gostaria de agendar um atendimento.';
    if (name) text += `\nNome: ${name}`;
    if (phone) text += `\nTelefone: ${phone}`;
    if (message) text += `\nMensagem: ${message}`;

    const number = '5532984101157';
    const url = `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  });
});