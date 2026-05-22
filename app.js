document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Menu Toggle
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  
  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      
      // Hamburger icon animation
      const spans = menuToggle.querySelectorAll('span');
      if (navMenu.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 6px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -6px)';
      } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
      }
    });

    // Close menu when a link is clicked
    const navLinks = navMenu.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const spans = menuToggle.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
      });
    });
  }

  // 2. Header Scroll Effect
  const header = document.getElementById('header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        header.classList.add('header-scrolled');
      } else {
        header.classList.remove('header-scrolled');
      }
    });
  }

  // 3. Services Expandable Accordion Card Effect
  const serviceCards = document.querySelectorAll('.service-card');
  serviceCards.forEach(card => {
    // We expand/collapse when clicking the card or the expand button
    const expandBtn = card.querySelector('.service-expand-btn');
    
    const toggleExpand = (e) => {
      // If clicked a link inside, let it go through
      if (e.target.tagName === 'A') return;
      
      const isExpanded = card.classList.contains('expanded');
      
      // Close all other expanded cards first (standard Accordion behavior)
      serviceCards.forEach(otherCard => {
        if (otherCard !== card && otherCard.classList.contains('expanded')) {
          otherCard.classList.remove('expanded');
          const otherList = otherCard.querySelector('.service-features-list');
          if (otherList) otherList.style.maxHeight = null;
        }
      });
      
      // Toggle current card
      card.classList.toggle('expanded');
      const list = card.querySelector('.service-features-list');
      
      if (list) {
        if (card.classList.contains('expanded')) {
          list.style.maxHeight = list.scrollHeight + 'px';
        } else {
          list.style.maxHeight = null;
        }
      }
    };
    
    card.addEventListener('click', toggleExpand);
  });

  // 4. Hardware & Software Licensing Interactive Filtering (Tabs)
  const tabButtons = document.querySelectorAll('.tab-btn');
  const hardwareCards = document.querySelectorAll('.hardware-card');
  
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active from all tabs
      tabButtons.forEach(b => b.classList.remove('active'));
      // Add active to current
      btn.classList.add('active');
      
      const filterValue = btn.getAttribute('data-filter');
      
      hardwareCards.forEach(card => {
        const category = card.getAttribute('data-category');
        
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300); // match transition time
        }
      });
    });
  });

  // 5. Scroll Animations (Intersection Observer)
  const animElements = document.querySelectorAll('.animate-fade-in');
  
  if ('IntersectionObserver' in window) {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.15
    };
    
    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // Animates only once
        }
      });
    }, observerOptions);
    
    animElements.forEach(elem => {
      observer.observe(elem);
    });
  } else {
    // Fallback if observer is not supported
    animElements.forEach(elem => {
      elem.classList.add('visible');
    });
  }
});
