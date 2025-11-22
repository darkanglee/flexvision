// ===== Navigation Toggle =====
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navMenu.classList.toggle('active');
});

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
  });
});

// ===== Navbar Scroll Effect =====
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ===== Smooth Scrolling =====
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

// ===== Active Navigation Link =====
window.addEventListener('scroll', () => {
  let current = '';
  const sections = document.querySelectorAll('section');
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (scrollY >= sectionTop - 200) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});

// ===== Hero Particles Effect =====
function createParticles() {
  const particlesContainer = document.querySelector('.hero-particles');
  const particleCount = 50;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.cssText = `
      position: absolute;
      width: ${Math.random() * 3 + 1}px;
      height: ${Math.random() * 3 + 1}px;
      background: ${Math.random() > 0.5 ? '#dc143c' : '#ff4757'};
      border-radius: 50%;
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      opacity: ${Math.random() * 0.5 + 0.2};
      animation: floatParticle ${Math.random() * 10 + 10}s linear infinite;
      animation-delay: ${Math.random() * 5}s;
    `;
    particlesContainer.appendChild(particle);
  }
}

// Add particle animation CSS
const style = document.createElement('style');
style.textContent = `
  @keyframes floatParticle {
    0% {
      transform: translateY(0) translateX(0);
      opacity: 0;
    }
    10% {
      opacity: 0.5;
    }
    90% {
      opacity: 0.5;
    }
    100% {
      transform: translateY(-100vh) translateX(${Math.random() * 100 - 50}px);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

createParticles();

// ===== Counter Animation =====
function animateCounter(element) {
  const target = parseInt(element.getAttribute('data-target'));
  const duration = 2000;
  const increment = target / (duration / 16);
  let current = 0;

  const updateCounter = () => {
    current += increment;
    if (current < target) {
      element.textContent = Math.floor(current) + '+';
      requestAnimationFrame(updateCounter);
    } else {
      element.textContent = target + '+';
    }
  };

  updateCounter();
}

// ===== Intersection Observer for Animations =====
const observerOptions = {
  threshold: 0.2,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      
      // Animate counters
      if (entry.target.classList.contains('stat-number')) {
        animateCounter(entry.target);
      }
      
      // Animate skill bars
      if (entry.target.classList.contains('skill-bar')) {
        const skillFill = entry.target.querySelector('.skill-fill');
        const width = skillFill.getAttribute('data-width');
        setTimeout(() => {
          skillFill.style.width = width + '%';
        }, 200);
      }
    }
  });
}, observerOptions);

// Observe elements
document.querySelectorAll('.stat-number').forEach(el => {
  observer.observe(el);
});

document.querySelectorAll('.skill-bar').forEach(el => {
  observer.observe(el);
});

document.querySelectorAll('.service-card, .portfolio-item, .tech-item, .contact-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'all 0.6s ease-out';
  observer.observe(el);
});

// ===== Portfolio Filter =====
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    // Remove active class from all buttons
    filterButtons.forEach(btn => btn.classList.remove('active'));
    // Add active class to clicked button
    button.classList.add('active');
    
    const filterValue = button.getAttribute('data-filter');
    
    portfolioItems.forEach(item => {
      const category = item.getAttribute('data-category');
      
      if (filterValue === 'all' || category === filterValue) {
        item.style.display = 'block';
        setTimeout(() => {
          item.style.opacity = '1';
          item.style.transform = 'translateY(0)';
        }, 10);
      } else {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        setTimeout(() => {
          item.style.display = 'none';
        }, 300);
      }
    });
  });
});

// ===== Testimonials Slider =====
const testimonialItems = document.querySelectorAll('.testimonial-item');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');
let currentTestimonial = 0;

function showTestimonial(index) {
  testimonialItems.forEach((item, i) => {
    item.classList.remove('active');
    if (i === index) {
      item.classList.add('active');
    }
  });
}

prevBtn.addEventListener('click', () => {
  currentTestimonial--;
  if (currentTestimonial < 0) {
    currentTestimonial = testimonialItems.length - 1;
  }
  showTestimonial(currentTestimonial);
});

nextBtn.addEventListener('click', () => {
  currentTestimonial++;
  if (currentTestimonial >= testimonialItems.length) {
    currentTestimonial = 0;
  }
  showTestimonial(currentTestimonial);
});

// Auto-slide testimonials
setInterval(() => {
  currentTestimonial++;
  if (currentTestimonial >= testimonialItems.length) {
    currentTestimonial = 0;
  }
  showTestimonial(currentTestimonial);
}, 5000);

// ===== Contact Form =====
const contactForm = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const formData = {
    name: document.getElementById('name').value,
    email: document.getElementById('email').value,
    message: document.getElementById('message').value
  };
  
  try {
    const response = await axios.post('/api/contact', formData);
    
    if (response.data.success) {
      formMessage.textContent = response.data.message;
      formMessage.className = 'form-message success';
      contactForm.reset();
      
      setTimeout(() => {
        formMessage.style.display = 'none';
      }, 5000);
    }
  } catch (error) {
    formMessage.textContent = error.response?.data?.message || 'Failed to send message. Please try again.';
    formMessage.className = 'form-message error';
    
    setTimeout(() => {
      formMessage.style.display = 'none';
    }, 5000);
  }
});

// ===== Cursor Effect =====
let cursorDot, cursorOutline;

function createCursor() {
  if (window.innerWidth > 768) {
    cursorDot = document.createElement('div');
    cursorOutline = document.createElement('div');
    
    cursorDot.style.cssText = `
      position: fixed;
      width: 8px;
      height: 8px;
      background: #dc143c;
      border-radius: 50%;
      pointer-events: none;
      z-index: 10000;
      transition: transform 0.15s ease;
    `;
    
    cursorOutline.style.cssText = `
      position: fixed;
      width: 30px;
      height: 30px;
      border: 2px solid rgba(220, 20, 60, 0.5);
      border-radius: 50%;
      pointer-events: none;
      z-index: 9999;
      transition: all 0.15s ease;
    `;
    
    document.body.appendChild(cursorDot);
    document.body.appendChild(cursorOutline);
    
    document.addEventListener('mousemove', (e) => {
      cursorDot.style.left = e.clientX - 4 + 'px';
      cursorDot.style.top = e.clientY - 4 + 'px';
      
      cursorOutline.style.left = e.clientX - 15 + 'px';
      cursorOutline.style.top = e.clientY - 15 + 'px';
    });
    
    // Hover effect on interactive elements
    const hoverElements = document.querySelectorAll('a, button, .portfolio-item, .service-card');
    
    hoverElements.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursorDot.style.transform = 'scale(2)';
        cursorOutline.style.transform = 'scale(1.5)';
        cursorOutline.style.borderColor = '#dc143c';
      });
      
      el.addEventListener('mouseleave', () => {
        cursorDot.style.transform = 'scale(1)';
        cursorOutline.style.transform = 'scale(1)';
        cursorOutline.style.borderColor = 'rgba(220, 20, 60, 0.5)';
      });
    });
  }
}

createCursor();

// ===== Parallax Effect =====
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  const heroContent = document.querySelector('.hero-content');
  const heroAvatar = document.querySelector('.hero-avatar');
  
  if (heroContent && window.innerWidth > 768) {
    heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
  }
  
  if (heroAvatar && window.innerWidth > 768) {
    heroAvatar.style.transform = `translateY(${scrolled * 0.2}px)`;
  }
});

// ===== Typing Effect for Hero Title =====
function typeWriter(element, text, speed = 100) {
  let i = 0;
  element.textContent = '';
  
  function type() {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  }
  
  type();
}

// Apply typing effect on load
window.addEventListener('load', () => {
  const titleHighlight = document.querySelector('.title-highlight');
  if (titleHighlight) {
    const originalText = titleHighlight.textContent;
    setTimeout(() => {
      typeWriter(titleHighlight, originalText, 150);
    }, 1000);
  }
});

// ===== Mouse Trail Effect =====
const trail = [];
const trailLength = 10;

document.addEventListener('mousemove', (e) => {
  if (window.innerWidth > 768) {
    const trailDot = document.createElement('div');
    trailDot.style.cssText = `
      position: fixed;
      width: 4px;
      height: 4px;
      background: rgba(220, 20, 60, 0.5);
      border-radius: 50%;
      pointer-events: none;
      z-index: 9998;
      left: ${e.clientX}px;
      top: ${e.clientY}px;
      animation: fadeOut 0.5s ease-out forwards;
    `;
    
    document.body.appendChild(trailDot);
    trail.push(trailDot);
    
    if (trail.length > trailLength) {
      const oldDot = trail.shift();
      oldDot.remove();
    }
    
    setTimeout(() => {
      trailDot.remove();
    }, 500);
  }
});

// Add fadeOut animation
const trailStyle = document.createElement('style');
trailStyle.textContent = `
  @keyframes fadeOut {
    to {
      opacity: 0;
      transform: scale(0);
    }
  }
`;
document.head.appendChild(trailStyle);

// ===== Page Load Animation =====
window.addEventListener('load', () => {
  document.body.style.overflow = 'visible';
});

// ===== Scroll to Top on Refresh =====
window.addEventListener('beforeunload', () => {
  window.scrollTo(0, 0);
});

// ===== Add Glow Effect on Scroll =====
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
  sections.forEach(section => {
    const rect = section.getBoundingClientRect();
    const isVisible = rect.top < window.innerHeight && rect.bottom >= 0;
    
    if (isVisible) {
      section.style.transition = 'all 0.3s ease';
    }
  });
});

// ===== Console Welcome Message =====
console.log('%c Welcome to FlexVision! ', 'background: linear-gradient(135deg, #dc143c, #ff4757); color: white; font-size: 20px; padding: 10px; border-radius: 5px;');
console.log('%c Designed with ❤️ and Code ', 'background: #0a0a0a; color: #dc143c; font-size: 14px; padding: 5px;');
