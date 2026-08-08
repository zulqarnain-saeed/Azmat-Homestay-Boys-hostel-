// ===========================
// NAVBAR SCROLL EFFECT
// ===========================
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  updateActiveLink();
});

// ===========================
// HAMBURGER MENU
// ===========================
const hamburger = document.getElementById('hamburger');
const navLinksList = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  navLinksList.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  if (navLinksList.classList.contains('open')) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  }
});

// Close menu when a link is clicked
navLinksList.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinksList.classList.remove('open');
    const spans = hamburger.querySelectorAll('span');
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  });
});

// ===========================
// ACTIVE LINK ON SCROLL
// ===========================
function updateActiveLink() {
  const sections = document.querySelectorAll('section[id]');
  let current = '';

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}

// ===========================
// SCROLL REVEAL ANIMATION
// ===========================
const revealElements = document.querySelectorAll('.reveal, .reveal-right');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      // Stagger animations for grid items
      const siblings = Array.from(entry.target.parentElement.children).filter(
        el => el.classList.contains('reveal') || el.classList.contains('reveal-right')
      );
      const idx = siblings.indexOf(entry.target);
      const delay = Math.min(idx * 80, 400);

      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);

      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -60px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

// ===========================
// SMOOTH SCROLL FOR ALL LINKS
// ===========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const offsetTop = target.offsetTop - 80;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
  });
});

// ===========================
// CONTACT FORM SUBMIT
// ===========================
function handleSubmit(e) {
  e.preventDefault();
  const btn = document.getElementById('submit-btn');
  const success = document.getElementById('form-success');

  btn.textContent = 'Sending...';
  btn.disabled = true;

  // Simulate send (no backend)
  setTimeout(() => {
    btn.textContent = 'Send Inquiry';
    btn.disabled = false;
    success.style.display = 'block';
    e.target.reset();

    // Get values for WhatsApp redirect
    const name = document.getElementById('name').value || 'Guest';
    const phone = document.getElementById('phone').value || '';
    const duration = document.getElementById('duration').value || '';
    const message = document.getElementById('message').value || '';

    const waText = encodeURIComponent(
      `Hello Azmat Homestay! My name is ${name}. Phone: ${phone}. Duration: ${duration}. ${message}`
    );

    setTimeout(() => {
      window.open(`https://wa.me/923347386941?text=${waText}`, '_blank');
    }, 800);

    setTimeout(() => { success.style.display = 'none'; }, 6000);
  }, 1200);
}

// ===========================
// RATING BAR ANIMATION
// ===========================
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.bar-fill').forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0';
        setTimeout(() => { bar.style.width = width; }, 200);
      });
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

const ratingSummary = document.querySelector('.rating-summary');
if (ratingSummary) barObserver.observe(ratingSummary);

// ===========================
// FLOATING WA BUTTON SHOW/HIDE
// ===========================
const floatWA = document.getElementById('float-whatsapp');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const current = window.scrollY;
  if (current < 200) {
    floatWA.style.opacity = '0';
    floatWA.style.transform = 'scale(0.8)';
    floatWA.style.pointerEvents = 'none';
  } else {
    floatWA.style.opacity = '1';
    floatWA.style.transform = 'scale(1)';
    floatWA.style.pointerEvents = 'auto';
  }
  lastScroll = current;
});

// Initialize float button
floatWA.style.transition = 'opacity 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease';
floatWA.style.opacity = '0';
floatWA.style.transform = 'scale(0.8)';
floatWA.style.pointerEvents = 'none';

// ===========================
// COUNTER ANIMATION FOR STATS
// ===========================
function animateCounter(el, target, duration = 1500) {
  let start = 0;
  const step = target / (duration / 16);
  const update = () => {
    start += step;
    if (start >= target) {
      el.textContent = el.dataset.suffix
        ? target + el.dataset.suffix
        : target + (el.dataset.append || '');
      return;
    }
    el.textContent = Math.floor(start) + (el.dataset.append || '');
    requestAnimationFrame(update);
  };
  update();
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

// ===========================
// TILT EFFECT ON CARDS
// ===========================
document.querySelectorAll('.amenity-card, .room-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -4;
    const rotateY = ((x - centerX) / centerX) * 4;
    card.style.transform = `translateY(-8px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.4s ease';
  });

  card.addEventListener('mouseenter', () => {
    card.style.transition = 'transform 0.1s ease';
  });
});

console.log('%c🏡 Azmat Homestay Website', 'color: #25a06e; font-size: 16px; font-weight: bold;');
console.log('%cBuilt with ❤️ for the best hostel in Rahim Yar Khan!', 'color: #8fa8b8;');
