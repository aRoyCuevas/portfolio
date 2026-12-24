// Recorrido de una captura más alta que su marco: baja despacio, se detiene al final y vuelve arriba
const SPEED = 65; // píxeles por segundo, medidos en la pantalla original de 1280 de ancho
const START = 1000;
const END = 2000;
const BACK = 1500;

export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export function tour(img: HTMLElement, frame: HTMLElement): Animation | null {
  const hidden = 1 - frame.clientHeight / Math.max(img.clientHeight, 1);
  if (hidden < 0.01) return null;
  const travel = (hidden * 1280 * img.clientHeight) / img.clientWidth / SPEED * 1000;
  const total = START + travel + END + BACK;
  const top = 'translateY(0)';
  const bottom = `translateY(${-hidden * 100}%)`;
  return img.animate([
    { transform: top, offset: 0 },
    { transform: top, offset: START / total },
    { transform: bottom, offset: (START + travel) / total },
    { transform: bottom, offset: (START + travel + END) / total, easing: 'ease-in-out' },
    { transform: top, offset: 1 },
  ], { duration: total, iterations: Infinity });
}

// Una captura en recorrido por vez, con su botón de pausa; la pausa se mantiene al cambiar de captura
export function tourPlayer(button: HTMLButtonElement | null, tag: HTMLElement | null) {
  let animation: Animation | null = null;
  let paused = calm();
  let visible = true;
  const sync = () => {
    if (paused || !visible) animation?.pause(); else animation?.play();
    for (const part of [button, tag]) {
      part?.classList.toggle('invisible', !animation);
      part?.toggleAttribute('data-paused', paused);
    }
    button?.setAttribute('aria-label', (paused ? button.dataset.play : button.dataset.pause) ?? '');
  };
  button?.addEventListener('click', () => { paused = !paused; sync(); });
  return {
    show(img: HTMLElement | null, frame: HTMLElement | null) {
      animation?.cancel();
      animation = img && frame ? tour(img, frame) : null;
      sync();
    },
    seen(value: boolean) { visible = value; sync(); },
  };
}
