// ──────────────────────────────────────────────────
//   NAV: scroll effect + hamburger
// ──────────────────────────────────────────────────
const navbar    = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
});

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  spans.forEach(s => s.classList.toggle('active'));
});

// Close menu when a link is clicked
navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

// ──────────────────────────────────────────────────
//   ACTIVE NAV LINK on scroll
// ──────────────────────────────────────────────────
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-link');

const activateLink = () => {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 100) {
      current = section.getAttribute('id');
    }
  });
  navItems.forEach(link => {
    link.style.color = '';
    link.style.background = '';
    if (link.getAttribute('href') === `#${current}`) {
      link.style.color = '#fff';
      link.style.background = 'rgba(255,255,255,0.07)';
    }
  });
};

window.addEventListener('scroll', activateLink, { passive: true });

// ──────────────────────────────────────────────────
//   SCROLL REVEAL using IntersectionObserver
// ──────────────────────────────────────────────────
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger children of grid/list parents
        const el = entry.target;
        el.style.transitionDelay = `${i * 0.04}s`;
        el.classList.add('visible');
        revealObserver.unobserve(el);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ──────────────────────────────────────────────────
//   SDG CARDS stagger on reveal
// ──────────────────────────────────────────────────
const sdgGrid = document.querySelector('.sdg-grid');
if (sdgGrid) {
  const gridObserver = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) {
        const cards = sdgGrid.querySelectorAll('.sdg-card');
        cards.forEach((card, i) => {
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px) scale(0.97)';
          card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0) scale(1)';
          }, 80 + i * 60);
        });
        gridObserver.disconnect();
      }
    },
    { threshold: 0.1 }
  );
  gridObserver.observe(sdgGrid);
}

// ──────────────────────────────────────────────────
//   POLICY CARDS stagger
// ──────────────────────────────────────────────────
const policyObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        policyObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08 }
);

document.querySelectorAll('.policy-card').forEach((card, i) => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(30px)';
  card.style.transition = `opacity 0.6s ease ${i * 0.1}s, transform 0.6s ease ${i * 0.1}s`;
  policyObserver.observe(card);
});

// ──────────────────────────────────────────────────
//   NITI + CHALLENGE CARDS stagger
// ──────────────────────────────────────────────────
const animateChildren = (selector, parentSelector, baseDelay = 60) => {
  const parents = document.querySelectorAll(parentSelector);
  parents.forEach(parent => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          const children = parent.querySelectorAll(selector);
          children.forEach((child, i) => {
            child.style.opacity = '0';
            child.style.transform = 'translateY(24px)';
            child.style.transition = `opacity 0.55s ease, transform 0.55s ease`;
            setTimeout(() => {
              child.style.opacity = '1';
              child.style.transform = 'translateY(0)';
            }, 100 + i * baseDelay);
          });
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(parent);
  });
};

animateChildren('.niti-card',      '.niti-cards',      80);
animateChildren('.challenge-item', '.challenges-grid', 80);
animateChildren('.ref-card',       '.refs-grid',       50);

// ──────────────────────────────────────────────────
//   SUBTLE PARALLAX on hero glows (mouse move)
// ──────────────────────────────────────────────────
const glows = document.querySelectorAll('.hero-glow');
document.addEventListener('mousemove', (e) => {
  const cx = window.innerWidth  / 2;
  const cy = window.innerHeight / 2;
  const dx = (e.clientX - cx) / cx;
  const dy = (e.clientY - cy) / cy;
  glows.forEach((glow, i) => {
    const factor = (i + 1) * 12;
    glow.style.transform = `translate(${dx * factor}px, ${dy * factor}px)`;
  });
});

// ──────────────────────────────────────────────────
//   SMOOTH COUNTER for hero stats
// ──────────────────────────────────────────────────
const animateCounter = (el, target, duration = 1500) => {
  const start = performance.now();
  const update = (time) => {
    const progress = Math.min((time - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target);
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target;
  };
  requestAnimationFrame(update);
};

const statNums = document.querySelectorAll('.stat-num');
const statsObserver = new IntersectionObserver(
  (entries) => {
    if (entries[0].isIntersecting) {
      statNums.forEach(el => {
        const target = parseInt(el.textContent, 10);
        animateCounter(el, target);
      });
      statsObserver.disconnect();
    }
  },
  { threshold: 0.5 }
);
if (statNums.length) statsObserver.observe(statNums[0].closest('.hero-stats'));
