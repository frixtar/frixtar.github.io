const navbar = document.getElementById('navbar');
const navLinks = document.getElementById('nav-links');
const menuToggle = document.querySelector('.menu-toggle');

window.addEventListener('scroll', () => {
  navbar?.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

menuToggle?.addEventListener('click', () => {
  const isOpen = menuToggle.classList.toggle('open');
  navLinks?.classList.toggle('open', isOpen);
  document.body.classList.toggle('menu-open', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
});

navLinks?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    menuToggle?.classList.remove('open');
    navLinks.classList.remove('open');
    document.body.classList.remove('menu-open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'Abrir menú');
  });
});

function startTypewriter() {
  const el = document.getElementById('typewriter');
  if (!el) return;

  const phrases = [
    'Construyendo apps con impacto real.',
    'Integrando IA en cada proyecto.',
    'Oaxaca × Tecnología × Innovación.',
    'Full-stack desde cero hasta producción.'
  ];
  let phraseIndex = 0;
  let characterIndex = 0;
  let deleting = false;

  function tick() {
    const phrase = phrases[phraseIndex];
    el.textContent = phrase.slice(0, characterIndex);

    if (!deleting) {
      characterIndex += 1;
      if (characterIndex > phrase.length) {
        deleting = true;
        setTimeout(tick, 1800);
        return;
      }
      setTimeout(tick, 44);
      return;
    }

    characterIndex -= 1;
    if (characterIndex < 0) {
      deleting = false;
      characterIndex = 0;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      setTimeout(tick, 350);
      return;
    }
    setTimeout(tick, 22);
  }

  tick();
}

function animateCounter(element, target) {
  const start = performance.now();
  const duration = 1300;

  function update(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    element.textContent = String(Math.round(eased * target));
    if (progress < 1) requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
}

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    entry.target.classList.add('visible');
    if (entry.target.classList.contains('stat-box')) {
      const number = entry.target.querySelector('.sb-num[data-target]');
      if (number) animateCounter(number, Number(number.dataset.target));
    }
    observer.unobserve(entry.target);
  });
}, { threshold: .12 });

document.querySelectorAll(
  '.section-eyebrow, .section-title, .fade-up, .stat-box, .stat-avail'
).forEach(element => observer.observe(element));

const scrambleCharacters = '!<>_\\/[]{}=+*^?#@';

document.querySelectorAll('.pr-title[data-scramble]').forEach(element => {
  element.addEventListener('mouseenter', () => {
    const text = element.dataset.scramble || element.textContent;
    let iteration = 0;
    clearInterval(element.scrambleTimer);

    element.scrambleTimer = setInterval(() => {
      element.textContent = text.split('').map((character, index) => {
        if (character === ' ') return ' ';
        if (index < iteration) return text[index];
        return scrambleCharacters[Math.floor(Math.random() * scrambleCharacters.length)];
      }).join('');

      if (iteration >= text.length) {
        clearInterval(element.scrambleTimer);
        element.textContent = text;
      }
      iteration += .5;
    }, 28);
  });
});

startTypewriter();
