// Carrusel: pista con scroll-snap nativo, los botones avanzan una captura y el contador sigue a la visible
for (const root of document.querySelectorAll<HTMLElement>('[data-carousel]')) {
  const track = root.querySelector<HTMLElement>('[data-track]');
  const counter = root.querySelector<HTMLElement>('[data-counter]');
  if (!track) continue;
  const slides = Array.from(track.children) as HTMLElement[];
  const current = () => Math.round(track.scrollLeft / Math.max(track.clientWidth, 1));
  const update = () => { if (counter) counter.textContent = `${Math.min(current() + 1, slides.length)} / ${slides.length}`; };
  const go = (step: number) => {
    const next = (current() + step + slides.length) % slides.length;
    track.scrollTo({ left: next * track.clientWidth, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  root.querySelector('[data-prev]')?.addEventListener('click', () => go(-1));
  root.querySelector('[data-next]')?.addEventListener('click', () => go(1));
  let frame = 0;
  track.addEventListener('scroll', () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(update); }, { passive: true });
  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
  });
  update();
}
