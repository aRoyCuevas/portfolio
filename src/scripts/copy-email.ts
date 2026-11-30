// "Copiar email" junto al botón de contacto: API del portapapeles, con respaldo para páginas sin HTTPS
async function copy(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.className = 'sr-only';
    document.body.append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  }
}

for (const root of document.querySelectorAll<HTMLElement>('[data-copy-email]')) {
  const button = root.querySelector<HTMLButtonElement>('[data-copy]');
  const label = root.querySelector<HTMLElement>('[data-copy-label]');
  const status = root.querySelector<HTMLElement>('[data-copy-status]');
  if (!button || !label) continue;
  const idle = label.textContent ?? '';
  let timer = 0;
  button.addEventListener('click', async () => {
    if (!(await copy(root.dataset.copyEmail ?? ''))) return;
    label.textContent = root.dataset.copied ?? idle;
    if (status) status.textContent = label.textContent;
    clearTimeout(timer);
    timer = window.setTimeout(() => { label.textContent = idle; if (status) status.textContent = ''; }, 2000);
  });
}
