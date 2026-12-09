(() => {
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!canHover.matches || reducedMotion.matches) return;

  const style = document.createElement('style');
  style.textContent = `
    html.pg-cursor-active,
    html.pg-cursor-active * {
      cursor: none !important;
    }
    html.pg-cursor-active input[type="text"],
    html.pg-cursor-active input[type="email"],
    html.pg-cursor-active input[type="tel"],
    html.pg-cursor-active input[type="search"],
    html.pg-cursor-active textarea {
      cursor: text !important;
    }
    .pg-cursor {
      position: fixed;
      top: 0;
      left: 0;
      width: 46px;
      height: 46px;
      margin-left: -23px;
      margin-top: -23px;
      pointer-events: none;
      z-index: 99999;
      opacity: 0;
      transition: opacity 180ms ease;
      will-change: transform;
    }
    .pg-cursor.is-visible { opacity: 1; }
    .pg-cursor.is-hidden-input { opacity: 0; }
    .pg-cursor-inner {
      width: 100%;
      height: 100%;
      position: relative;
      transition: transform 200ms cubic-bezier(.22, .61, .36, 1);
    }
    .pg-cursor.is-hover .pg-cursor-inner { transform: scale(1.24); }
    .pg-cursor.is-down .pg-cursor-inner { transform: scale(0.9); }
    .pg-cursor-ring {
      position: absolute;
      inset: 0;
      background-color: #6B3529;
      -webkit-mask: url("/assets/pgorne-circle-logo.png") center/contain no-repeat;
      mask: url("/assets/pgorne-circle-logo.png") center/contain no-repeat;
      animation: pgCursorSpin 12s linear infinite;
      will-change: transform;
    }
    .pg-cursor-dot {
      position: absolute;
      top: 50%;
      left: 50%;
      width: 4px;
      height: 4px;
      margin-left: -2px;
      margin-top: -2px;
      border-radius: 50%;
      background-color: #6B3529;
      transition: transform 180ms ease, opacity 180ms ease;
    }
    .pg-cursor.is-hover .pg-cursor-dot { transform: scale(1.35); }
    @keyframes pgCursorSpin {
      from { transform: rotate(0deg); }
      to   { transform: rotate(360deg); }
    }
  `;
  document.head.appendChild(style);

  const cursor = document.createElement('div');
  cursor.className = 'pg-cursor';
  cursor.setAttribute('aria-hidden', 'true');
  cursor.innerHTML = '<div class="pg-cursor-inner"><div class="pg-cursor-ring"></div><div class="pg-cursor-dot"></div></div>';
  document.body.appendChild(cursor);

  const INTERACTIVE = 'a, button, select, summary, [role="button"], .stage, .menu-toggle, .galerie-nav, .page-hit';
  const TEXT_INPUT = 'input[type="text"], input[type="email"], input[type="tel"], input[type="search"], textarea';

  let active = false;

  document.addEventListener('mousemove', (e) => {
    if (!active) {
      active = true;
      document.documentElement.classList.add('pg-cursor-active');
    }
    cursor.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
    cursor.classList.add('is-visible');

    const target = e.target;
    const isInput = target && target.closest && target.closest(TEXT_INPUT);
    cursor.classList.toggle('is-hidden-input', Boolean(isInput));
    const isInteractive = !isInput && target && target.closest && target.closest(INTERACTIVE);
    cursor.classList.toggle('is-hover', Boolean(isInteractive));
  }, { passive: true });

  document.addEventListener('mousedown', () => cursor.classList.add('is-down'));
  document.addEventListener('mouseup', () => cursor.classList.remove('is-down'));
  document.addEventListener('mouseleave', () => cursor.classList.remove('is-visible'));
})();
