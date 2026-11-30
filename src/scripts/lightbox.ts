// Abre una captura del carrusel en grande; las flechas recorren el mismo proyecto y al cerrar el foco vuelve a la captura
const dialog = document.querySelector<HTMLDialogElement>('[data-lightbox]');
const img = dialog?.querySelector<HTMLImageElement>('[data-lightbox-img]');
const count = dialog?.querySelector<HTMLElement>('[data-lightbox-count]');
if (dialog && img && count) {
  let slides: HTMLButtonElement[] = [];
  let index = 0;
  const show = (i: number) => {
    index = (i + slides.length) % slides.length;
    const slide = slides[index];
    img.src = slide.dataset.zoom ?? '';
    img.alt = slide.querySelector('img')?.alt ?? '';
    count.textContent = `${index + 1} / ${slides.length}`;
  };
  for (const button of document.querySelectorAll<HTMLButtonElement>('[data-zoom]')) {
    button.addEventListener('click', () => {
      slides = Array.from(button.closest('[data-track]')?.querySelectorAll<HTMLButtonElement>('[data-zoom]') ?? [button]);
      show(slides.indexOf(button));
      dialog.showModal();
    });
  }
  dialog.querySelector('[data-lightbox-prev]')?.addEventListener('click', () => show(index - 1));
  dialog.querySelector('[data-lightbox-next]')?.addEventListener('click', () => show(index + 1));
  dialog.querySelector('[data-lightbox-close]')?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => { if (e.target === dialog || e.target === dialog.firstElementChild || e.target === img.parentElement) dialog.close(); });
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); show(index + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); show(index - 1); }
  });
}
