(() => {
  const slides = [...document.querySelectorAll('.slide')];
  const prev = document.getElementById('prevBtn');
  const next = document.getElementById('nextBtn');
  const start = document.getElementById('startBtn');
  const restart = document.getElementById('restartBtn');
  const print = document.getElementById('printBtn');
  const current = document.getElementById('currentPage');
  const bar = document.getElementById('progressBar');
  const music = document.getElementById('bgMusic');
  let index = 0;
  let musicStarted = false;

  function startMusic() {
    if (musicStarted) return;
    music.volume = 0.13;
    const attempt = music.play();
    if (attempt && typeof attempt.catch === 'function') attempt.catch(() => {});
    musicStarted = true;
  }
  function show(n) {
    index = Math.max(0, Math.min(slides.length - 1, n));
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === index);
      slide.setAttribute('aria-hidden', i === index ? 'false' : 'true');
    });
    current.textContent = ['۱','۲','۳','۴','۵','۶','۷'][index];
    bar.style.width = `${((index + 1) / slides.length) * 100}%`;
    prev.disabled = index === 0;
    next.disabled = index === slides.length - 1;
    if (index > 0) startMusic();
  }
  function forward() { startMusic(); show(index + 1); }
  function backward() { show(index - 1); }
  start.addEventListener('click', forward);
  next.addEventListener('click', forward);
  prev.addEventListener('click', backward);
  restart.addEventListener('click', () => show(0));
  print.addEventListener('click', () => window.print());
  document.addEventListener('keydown', e => {
    if (['ArrowLeft','ArrowRight','PageDown','PageUp',' '].includes(e.key)) e.preventDefault();
    if (e.key === 'ArrowLeft' || e.key === 'PageDown' || e.key === ' ') forward();
    if (e.key === 'ArrowRight' || e.key === 'PageUp') backward();
    if (e.key === 'Home') show(0);
    if (e.key === 'End') show(slides.length - 1);
  });
  document.addEventListener('pointerdown', startMusic, {once:true});
  document.addEventListener('keydown', startMusic, {once:true});
  show(0);
})();