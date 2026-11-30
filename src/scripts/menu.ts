// Menú del celular: el botón abre y cierra el panel; un enlace o Escape lo cierran
const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const panel = document.getElementById('menu-mobile');
if (toggle && panel) {
  const set = (open: boolean) => { panel.hidden = !open; toggle.setAttribute('aria-expanded', String(open)); };
  toggle.addEventListener('click', () => set(panel.hidden));
  for (const link of panel.querySelectorAll('[data-menu-link]')) link.addEventListener('click', () => set(false));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panel.hidden) { set(false); toggle.focus(); } });
}
