import { tourPlayer } from './tour';

// Abre una captura del carrusel en grande; las flechas recorren el mismo proyecto y al cerrar el foco vuelve a la captura
const dialog = document.querySelector<HTMLDialogElement>('[data-lightbox]');
const img = dialog?.querySelector<HTMLImageElement>('[data-lightbox-img]');
const count = dialog?.querySelector<HTMLElement>('[data-lightbox-count]');
const stage = dialog?.querySelector<HTMLElement>('[data-lightbox-stage]');
const frame = dialog?.querySelector<HTMLElement>('[data-lightbox-frame]');
if (dialog && img && count && stage && frame) {
  const player = tourPlayer(dialog.querySelector<HTMLButtonElement>('[data-tour]'), dialog.querySelector<HTMLElement>('[data-tour-tag]'));
  let slides: HTMLButtonElement[] = [];
  let index = 0;
  const show = (i: number) => {
    index = (i + slides.length) % slides.length;
    const slide = slides[index];
    const source = slide.querySelector('img');
    const tall = source?.hasAttribute('data-tall') ?? false;
    img.src = slide.dataset.zoom ?? '';
    img.alt = source?.alt ?? '';
    stage.classList.toggle('tour-stage', tall);
    frame.classList.toggle('tour-frame', tall);
    player.show(null, null);
    if (tall) img.decode().then(() => { if (slides[index] === slide && dialog.open) player.show(img, frame); }).catch(() => {});
    count.textContent = `${index + 1} / ${slides.length}`;
  };
  for (const button of document.querySelectorAll<HTMLButtonElement>('[data-zoom]')) {
    button.addEventListener('click', () => {
      slides = Array.from(button.closest('[data-track]')?.querySelectorAll<HTMLButtonElement>('[data-zoom]') ?? [button]);
      dialog.showModal();
      show(slides.indexOf(button));
    });
  }
  dialog.querySelector('[data-lightbox-prev]')?.addEventListener('click', () => show(index - 1));
  dialog.querySelector('[data-lightbox-next]')?.addEventListener('click', () => show(index + 1));
  dialog.querySelector('[data-lightbox-close]')?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => player.show(null, null));
  dialog.addEventListener('click', (e) => { if (e.target === dialog || e.target === dialog.firstElementChild || e.target === stage) dialog.close(); });
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); show(index + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); show(index - 1); }
  });
}
