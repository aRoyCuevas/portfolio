// Pedido de demo: el mail del contacto sale con el asunto del proyecto elegido y el botón se resalta al llegar
const mail = document.querySelector<HTMLAnchorElement>('#contact a[href^="mailto:"]');
if (mail) {
  const base = mail.href.split('?')[0];
  document.querySelectorAll<HTMLAnchorElement>('a[data-demo]').forEach((link) => {
    link.addEventListener('click', () => {
      mail.href = `${base}?subject=${encodeURIComponent(link.dataset.demo ?? '')}`;
      mail.classList.remove('demo-pulse');
      void mail.offsetWidth;
      mail.classList.add('demo-pulse');
    });
  });
}
