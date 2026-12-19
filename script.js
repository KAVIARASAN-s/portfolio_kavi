// =========================================================
// S. KAVIARASAN - PORTFOLIO MAIN SCRIPT
// =========================================================

document.addEventListener('DOMContentLoaded', () => {

  // --- AUTO FOOTER YEAR ---
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // --- NAVBAR SCROLL & BACK TO TOP ---
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('is-scrolled');
      backToTop.classList.add('is-visible');
    } else {
      navbar.classList.remove('is-scrolled');
      backToTop.classList.remove('is-visible');
    }
  });

  if (backToTop) {
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // --- MOBILE MENU ---
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const navOverlay = document.getElementById('navOverlay');
  const navItems = document.querySelectorAll('.nav-link');
  function toggleMenu() {
    const isOpen = navLinks.classList.contains('is-open');
    navLinks.classList.toggle('is-open');
    navOverlay.classList.toggle('is-active');
    hamburger.setAttribute('aria-expanded', !isOpen);
  }
  if (hamburger) {
    hamburger.addEventListener('click', toggleMenu);
    navOverlay.addEventListener('click', toggleMenu);
    navItems.forEach(link => link.addEventListener('click', () => { if (navLinks.classList.contains('is-open')) toggleMenu(); }));
  }

  // --- ACTIVE MENU LINK (SCROLL SPY) ---
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      if (scrollY >= (section.offsetTop - 150)) current = section.getAttribute('id');
    });
    navItems.forEach(link => {
      link.classList.remove('is-active');
      if (link.getAttribute('href') === `#${current}`) link.classList.add('is-active');
    });
  });

  // --- SCROLL REVEAL ANIMATIONS ---
  const revealElements = document.querySelectorAll('[data-reveal]');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.getAttribute('data-reveal-delay');
        if (delay) entry.target.style.transitionDelay = `${delay}ms`;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  revealElements.forEach(el => revealObserver.observe(el));

  // --- PROGRESS BAR ANIMATIONS ---
  const progressBars = document.querySelectorAll('.bar span[data-bar]');
  const barObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.width = entry.target.getAttribute('data-bar') + '%';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  progressBars.forEach(bar => barObserver.observe(bar));

  // --- MODALS (PROJECT DETAILS) ---
  const openModalBtns = document.querySelectorAll('[data-modal-open]');
  const closeBtns = document.querySelectorAll('[data-modal-close]');
  const modals = document.querySelectorAll('.modal');
  openModalBtns.forEach(btn => btn.addEventListener('click', () => {
    document.getElementById(btn.getAttribute('data-modal-open')).classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }));
  closeBtns.forEach(btn => btn.addEventListener('click', () => {
    modals.forEach(modal => modal.classList.remove('is-open'));
    document.body.style.overflow = '';
  }));

  // --- PROJECT IMAGE CAROUSEL ---
  const carousels = document.querySelectorAll('.project-carousel');
  carousels.forEach(carousel => {
    const track = carousel.querySelector('.carousel-track');
    const images = carousel.querySelectorAll('.carousel-img');
    const prevBtn = carousel.querySelector('.prev-btn');
    const nextBtn = carousel.querySelector('.next-btn');
    let currentIndex = 0;
    const totalImages = images.length;
    let interval;

    function updateCarousel() { track.style.transform = `translateX(-${currentIndex * 100}%)`; }
    function nextSlide() { currentIndex = (currentIndex + 1) % totalImages; updateCarousel(); }
    function prevSlide() { currentIndex = (currentIndex - 1 + totalImages) % totalImages; updateCarousel(); }
    function startAutoSlide() { clearInterval(interval); interval = setInterval(nextSlide, 3000); }
    function stopAutoSlide() { clearInterval(interval); }

    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);
    carousel.addEventListener('mouseenter', stopAutoSlide);
    carousel.addEventListener('mouseleave', startAutoSlide);
    startAutoSlide();
  });

  // --- IMAGE LIGHTBOX (CLICK TO REVEAL) ---
  const lightbox = document.getElementById('imageLightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxOverlay = document.getElementById('lightboxOverlay');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  const carouselImagesToClick = document.querySelectorAll('.carousel-img');
  const certWrappers = document.querySelectorAll('.js-lightbox-cert');

  let currentImageSet = [];
  let currentImageIndex = -1;

  const closeLightbox = () => {
    if (lightbox) {
      lightbox.classList.remove('is-active');
      document.body.style.overflow = '';
      setTimeout(() => { if (lightboxImg) lightboxImg.src = ''; }, 300);
      currentImageSet = [];
      currentImageIndex = -1;
    }
  };

  const handleLightboxCloseClick = () => {
    if (window.history.state && window.history.state.isLightboxOpen) {
      window.history.back();
    } else {
      closeLightbox();
    }
  };

  window.addEventListener('popstate', () => {
    if (lightbox && lightbox.classList.contains('is-active')) {
      closeLightbox();
    }
  });

  const showImage = (index) => {
    if (currentImageSet.length > 0 && index >= 0 && index < currentImageSet.length) {
      lightboxImg.src = currentImageSet[index];
      currentImageIndex = index;
    }
  };

  const showPrevImage = () => {
    const newIndex = (currentImageIndex - 1 + currentImageSet.length) % currentImageSet.length;
    showImage(newIndex);
  };

  const showNextImage = () => {
    const newIndex = (currentImageIndex + 1) % currentImageSet.length;
    showImage(newIndex);
  };

  if (lightbox) {
    carouselImagesToClick.forEach(img => {
      img.addEventListener('click', (e) => {
        e.stopPropagation();
        currentImageSet = Array.from(img.closest('.carousel-track').querySelectorAll('.carousel-img')).map(el => el.src);
        currentImageIndex = currentImageSet.indexOf(img.src);
        window.history.pushState({ isLightboxOpen: true }, '', '#view-image');
        showImage(currentImageIndex);
        lightbox.classList.add('is-active');
        document.body.style.overflow = 'hidden';
      });
    });

    certWrappers.forEach(wrap => {
      wrap.addEventListener('click', (e) => {
        e.preventDefault();
        const imgEl = wrap.querySelector('img');
        currentImageSet = [imgEl.src];
        currentImageIndex = 0;
        window.history.pushState({ isLightboxOpen: true }, '', '#view-certificate');
        showImage(currentImageIndex);
        lightbox.classList.add('is-active');
        document.body.style.overflow = 'hidden';
      });
    });

    lightboxClose.addEventListener('click', handleLightboxCloseClick);
    lightboxOverlay.addEventListener('click', handleLightboxCloseClick);
    lightboxPrev.addEventListener('click', showPrevImage);
    lightboxNext.addEventListener('click', showNextImage);
  }

  // --- NUMBER COUNTERS ---
  const counters = document.querySelectorAll('[data-counter]');
  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = +entry.target.getAttribute('data-target');
        const suffix = entry.target.getAttribute('data-suffix') || '';
        let count = 0;
        const speed = 30;
        const inc = target / speed;

        const updateCount = () => {
          count += inc;
          if (count < target) {
            entry.target.innerText = Math.ceil(count) + suffix;
            requestAnimationFrame(updateCount);
          } else {
            entry.target.innerText = target + suffix;
          }
        };
        updateCount();
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => counterObserver.observe(counter));

  // --- TYPEWRITER EFFECT ---
  const typeWriterElement = document.getElementById('typewriter');
  if (typeWriterElement) {
    const roles = ["Data Analyst", "Power BI Developer", "SQL Intern", "AI Enthusiast"];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {
      const currentRole = roles[roleIndex];

      if (isDeleting) {
        charIndex--;
      } else {
        charIndex++;
      }

      typeWriterElement.textContent = currentRole.substring(0, charIndex);
      let typingSpeed = isDeleting ? 50 : 100;

      if (!isDeleting && charIndex === currentRole.length) {
        typingSpeed = 2000;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typingSpeed = 500;
      }
      setTimeout(typeEffect, typingSpeed);
    }
    setTimeout(typeEffect, 1000);
  }
  // --- CONTACT FORM (Web3Forms) ---
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const fields = ['cf-name', 'cf-email', 'cf-subject', 'cf-message'];
      let isValid = true;

      fields.forEach((id) => {
        const input = document.getElementById(id);
        const fieldWrap = input.closest('.form-field');
        const errorSpan = contactForm.querySelector(`[data-error-for="${id}"]`);
        const val = input.value.trim();

        fieldWrap.classList.remove('has-error');
        errorSpan.textContent = '';

        if (!val) {
          fieldWrap.classList.add('has-error');
          errorSpan.textContent = 'This field is required.';
          isValid = false;
        } else if (id === 'cf-email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
          fieldWrap.classList.add('has-error');
          errorSpan.textContent = 'Please enter a valid email.';
          isValid = false;
        }
      });

      if (!isValid) return;

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalBtnHTML = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
      formStatus.textContent = '';

      try {
        const formData = new FormData(contactForm);
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          body: formData
        });
        const result = await response.json();

        if (result.success) {
          formStatus.textContent = 'Message sent successfully! I will get back to you soon.';
          formStatus.style.color = 'var(--success)';
          contactForm.reset();
        } else {
          formStatus.textContent = 'Something went wrong. Please try again.';
          formStatus.style.color = 'var(--error)';
        }
      } catch (err) {
        formStatus.textContent = 'Network error. Please email me directly.';
        formStatus.style.color = 'var(--error)';
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHTML;
      }
    });
  }


});