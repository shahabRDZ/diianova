/* ============================================
   DIIANOVA - Main JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // === Navbar Scroll Effect ===
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
    });
  }

  // === Mobile Menu ===
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileMenu = document.querySelector('.mobile-menu');
  const mobileClose = document.querySelector('.mobile-close');

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      mobileMenu.classList.add('active');
      document.body.style.overflow = 'hidden';
    });

    if (mobileClose) {
      mobileClose.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
      });
    }

    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // === Scroll Animations (Intersection Observer) ===
  const animatedElements = document.querySelectorAll('.fade-up, .fade-in, .slide-left, .slide-right, .stagger-children');

  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  animatedElements.forEach(el => observer.observe(el));

  // === Product Card Hover ===
  document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateY(-4px)';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0)';
    });
  });

  // === Quantity Selector ===
  const qtyMinus = document.querySelector('.qty-minus');
  const qtyPlus = document.querySelector('.qty-plus');
  const qtyInput = document.querySelector('.qty-input');

  if (qtyMinus && qtyPlus && qtyInput) {
    qtyMinus.addEventListener('click', () => {
      const val = parseInt(qtyInput.value);
      if (val > 1) qtyInput.value = val - 1;
    });
    qtyPlus.addEventListener('click', () => {
      const val = parseInt(qtyInput.value);
      if (val < 99) qtyInput.value = val + 1;
    });
  }

  // === Product Thumbnails ===
  document.querySelectorAll('.product-thumbnails .thumb').forEach(thumb => {
    thumb.addEventListener('click', () => {
      document.querySelectorAll('.product-thumbnails .thumb').forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
      const mainImg = document.querySelector('.product-main-image img');
      if (mainImg && thumb.dataset.image) {
        mainImg.style.opacity = '0';
        setTimeout(() => {
          mainImg.src = thumb.dataset.image;
          mainImg.style.opacity = '1';
        }, 200);
      }
    });
  });

  // === Shop Filters ===
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const group = btn.closest('.filter-group');
      if (group) {
        group.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      }
      btn.classList.add('active');

      // Filter animation
      const cards = document.querySelectorAll('.shop-grid .product-card');
      cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'scale(0.95)';
      });
      setTimeout(() => {
        cards.forEach(card => {
          card.style.opacity = '1';
          card.style.transform = 'scale(1)';
        });
      }, 300);
    });
  });

  // === Newsletter Form ===
  const newsletterForm = document.querySelector('.newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = newsletterForm.querySelector('input');
      if (input && input.value) {
        const btn = newsletterForm.querySelector('button');
        btn.textContent = 'Thank You!';
        btn.style.background = 'var(--color-accent)';
        input.value = '';
        setTimeout(() => {
          btn.textContent = 'Subscribe';
          btn.style.background = '';
        }, 3000);
      }
    });
  }

  // === Add to Cart Animation ===
  const addToCartBtn = document.querySelector('.add-to-cart-btn');
  if (addToCartBtn) {
    addToCartBtn.addEventListener('click', () => {
      const original = addToCartBtn.textContent;
      addToCartBtn.textContent = 'Added to Cart ✓';
      addToCartBtn.style.background = '#5a7a5a';
      setTimeout(() => {
        addToCartBtn.textContent = original;
        addToCartBtn.style.background = '';
      }, 2000);

      // Update cart count
      const cartCount = document.querySelector('.cart-count');
      if (cartCount) {
        const current = parseInt(cartCount.textContent);
        cartCount.textContent = current + parseInt(document.querySelector('.qty-input')?.value || 1);
        cartCount.style.transform = 'scale(1.3)';
        setTimeout(() => { cartCount.style.transform = 'scale(1)'; }, 300);
      }
    });
  }

  // === Smooth anchor scrolling ===
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // === Parallax-like subtle effect on hero ===
  const hero = document.querySelector('.hero');
  if (hero) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      if (scrolled < window.innerHeight) {
        const heroImage = hero.querySelector('.hero-image-wrapper');
        if (heroImage) {
          heroImage.style.transform = `translateY(${scrolled * 0.1}px)`;
        }
      }
    });
  }

});
