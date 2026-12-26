// Villa南千歳 — 演出用スクリプト（なくても内容はすべて表示される）
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // スクロールでふわっと表示
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -10% 0px' });
  document.querySelectorAll('.reveal').forEach((el) => reduce ? el.classList.add('in') : io.observe(el));

  // 数字のカウントアップ
  const count = (el) => {
    const end = parseFloat(el.dataset.count), dec = (el.dataset.count.split('.')[1] || '').length;
    const ring = el.closest('.ring'), t0 = performance.now(), dur = 1400;
    const step = (t) => {
      const k = Math.min(1, (t - t0) / dur), v = end * (1 - Math.pow(1 - k, 3));
      el.textContent = v.toFixed(dec);
      if (ring) ring.style.setProperty('--p', (v / 10) * 100);
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if (!reduce) {
    const co = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { count(e.target); co.unobserve(e.target); }
    }), { threshold: .6 });
    document.querySelectorAll('[data-count]').forEach((el) => co.observe(el));
  }

  // ギャラリーの拡大表示
  const lb = document.querySelector('.lb');
  if (lb && lb.showModal) {
    const img = lb.querySelector('img'), cap = lb.querySelector('p');
    document.querySelectorAll('.gallery figure').forEach((f) => f.addEventListener('click', () => {
      const s = f.querySelector('img');
      img.src = s.currentSrc || s.src; img.alt = s.alt;
      cap.textContent = f.querySelector('figcaption')?.textContent || '';
      lb.showModal();
    }));
    lb.addEventListener('click', (e) => { if (e.target === lb || e.target.closest('.lb-close')) lb.close(); });
  }

  // スマホの予約ボタン：ファーストビューを過ぎたら表示、予約案内の近くでは隠す
  const fc = document.querySelector('.float-cta'), hero = document.querySelector('.hero');
  if (fc && hero) {
    const onScroll = () => {
      const past = scrollY > hero.offsetHeight * .8;
      const nearEnd = innerHeight + scrollY > document.body.scrollHeight - 700;
      fc.classList.toggle('show', past && !nearEnd);
    };
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }
})();
