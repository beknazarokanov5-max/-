
const burger  = document.getElementById('burger');
const navLinks = document.querySelector('.nav-links');

burger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const spans = burger.querySelectorAll('span');
  if (navLinks.classList.contains('open')) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity   = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans.forEach(s => (s.style.transform = '', s.style.opacity = ''));
  }
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    burger.querySelectorAll('span').forEach(s => (s.style.transform = '', s.style.opacity = ''));
  });
});

const sections = document.querySelectorAll('section[id]');
const allNavLinks = document.querySelectorAll('.nav-links a');

function updateActiveLink() {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) {
      current = sec.getAttribute('id');
    }
  });
  allNavLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
}

window.addEventListener('scroll', updateActiveLink, { passive: true });
updateActiveLink();

const observerOptions = {
  threshold: 0.15,
  rootMargin: '0px 0px -40px 0px',
};

const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    const el    = entry.target;
    const delay = parseInt(el.dataset.delay || 0, 10);

    setTimeout(() => {
      el.classList.add('visible');

      el.querySelectorAll('.skill-fill').forEach(fill => {
        const pct = fill.dataset.pct;
        fill.style.width = pct + '%';
      });
    }, delay);

    fadeObserver.unobserve(el);
  });
}, observerOptions);


const animatedEls = document.querySelectorAll(
  '.skill-category, .timeline-item, .edu-card'
);
animatedEls.forEach(el => fadeObserver.observe(el));


function triggerVisibleBars() {
  document.querySelectorAll('.skill-category.visible .skill-fill').forEach(fill => {
    fill.style.width = fill.dataset.pct + '%';
  });
}
setTimeout(triggerVisibleBars, 300);


const contactCards = document.querySelectorAll('.contact-card');
const contactObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (!entry.isIntersecting) return;
    setTimeout(() => {
      entry.target.style.opacity   = '1';
      entry.target.style.transform = 'translateY(0)';
    }, i * 80);
    contactObserver.unobserve(entry.target);
  });
}, { threshold: 0.2 });

contactCards.forEach(card => {
  card.style.opacity   = '0';
  card.style.transform = 'translateY(20px)';
  card.style.transition = 'opacity 0.45s, transform 0.45s';
  contactObserver.observe(card);
});


const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => {
  nav.style.background = window.scrollY > 40
    ? 'rgba(15, 17, 23, 0.97)'
    : 'rgba(15, 17, 23, 0.85)';
}, { passive: true });


const roleEl = document.querySelector('.hero-role');
if (roleEl) {
  const roles = [
    'Full-Stack Разработчик',
    'UI Designer',
    'Problem Solver',
  ];
  let ri = 0, ci = 0, deleting = false;
  const originalText = roleEl.textContent;

  function type() {
    const current = roles[ri];
    if (deleting) {
      ci--;
    } else {
      ci++;
    }

    roleEl.textContent = current.slice(0, ci);

    let delay = deleting ? 55 : 95;

    if (!deleting && ci === current.length) {
      delay = 1800;
      deleting = true;
    } else if (deleting && ci === 0) {
      deleting = false;
      ri = (ri + 1) % roles.length;
      delay = 300;
    }

    setTimeout(type, delay);
  }

  setTimeout(type, 1400);
}


const photoWrap = document.querySelector('.hero-photo-wrap');
if (photoWrap) {
  photoWrap.addEventListener('mousemove', (e) => {
    const rect = photoWrap.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width  - 0.5) * 12;
    const y = ((e.clientY - rect.top)  / rect.height - 0.5) * 12;
    photoWrap.style.transform = `perspective(600px) rotateX(${-y}deg) rotateY(${x}deg)`;
  });
  photoWrap.addEventListener('mouseleave', () => {
    photoWrap.style.transform = '';
  });
}
