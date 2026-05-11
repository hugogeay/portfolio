document.addEventListener('DOMContentLoaded', () => {
  initCursor();
  initButtonShimmer();
  initScrollReveal();
  initCounters();
});

/* ── Custom cursor ───────────────────────────────────── */

function initCursor() {
  const cursor = document.querySelector('.cursor');
  if (!cursor || window.matchMedia('(pointer: coarse)').matches) return;

  let mouseX = 0, mouseY = 0;
  let curX = 0, curY = 0;
  let visible = false;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (!visible) {
      cursor.classList.add('visible');
      visible = true;
    }
  });

  document.addEventListener('mouseleave', () => {
    cursor.classList.remove('visible');
    visible = false;
  });

  const hoverTargets = 'a, button, .compet-card, .projects-subject, .history-card';
  document.querySelectorAll(hoverTargets).forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('hovered'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('hovered'));
  });

  function tick() {
    curX += (mouseX - curX) * 0.11;
    curY += (mouseY - curY) * 0.11;
    cursor.style.left = curX + 'px';
    cursor.style.top  = curY + 'px';
    requestAnimationFrame(tick);
  }
  tick();
}

/* ── Button letter shimmer ───────────────────────────── */

function initButtonShimmer() {
  const buttons = document.querySelectorAll('.button1, .button2');

  // Colors: button1 = orange / lavender, button2 = lightBlue / lightOrange
  const palettes = [
    ['#d97d45', '#a180bf'],
    ['#8aaacf', '#f2a77a'],
  ];

  buttons.forEach((btn, idx) => {
    const colors = palettes[idx] ?? palettes[0];
    const text = btn.textContent.trim();

    btn.innerHTML = '';
    [...text].forEach(char => {
      const span = document.createElement('span');
      span.className = 'letter';
      span.textContent = char === ' ' ? ' ' : char;
      btn.appendChild(span);
    });

    btn.addEventListener('mouseenter', () => shimmerLetters(btn, colors, 1));
    btn.addEventListener('mouseleave', () => resetLetters(btn));
  });
}

function shimmerLetters(btn, colors, dir) {
  const letters = btn.querySelectorAll('.letter');
  letters.forEach((letter, i) => {
    setTimeout(() => {
      letter.classList.remove('shimmer');
      void letter.offsetWidth; // force reflow to restart animation
      letter.classList.add('shimmer');
      letter.style.color = colors[i % 2];
    }, i * 32);
  });
}

function resetLetters(btn) {
  btn.querySelectorAll('.letter').forEach((letter, i) => {
    setTimeout(() => {
      letter.classList.remove('shimmer');
      letter.style.color = '';
    }, i * 18);
  });
}

/* ── Scroll reveal ───────────────────────────────────── */

function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  elements.forEach(el => observer.observe(el));
}

/* ── Stat counters ───────────────────────────────────── */

function initCounters() {
  const counters = document.querySelectorAll('.stat-number');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
}

function animateCounter(el) {
  const target = parseInt(el.dataset.count, 10);
  const duration = 1400;
  const start = performance.now();

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target);
    if (progress < 1) requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
}
