/**
 * Rola até a seção. Espera ela existir, porque a parte de baixo da home carrega depois do topo,
 * e acerta a posição se algo acima (os posts do blog) mudar de altura durante a rolagem.
 */
export const irParaSecao = (id: string, tentativas = 40) => {
  const el = document.getElementById(id);
  if (!el) {
    if (tentativas > 0) window.setTimeout(() => irParaSecao(id, tentativas - 1), 100);
    return;
  }
  el.scrollIntoView({ behavior: 'smooth' });

  // Se a pessoa mexer na página, não puxa de volta.
  const eventos = ['wheel', 'touchstart', 'keydown', 'mousedown'];
  let mexeu = false;
  const marcar = () => { mexeu = true; };
  eventos.forEach((e) => window.addEventListener(e, marcar, { passive: true }));
  const conferir = () => {
    if (!mexeu && el.isConnected && Math.abs(el.getBoundingClientRect().top) > 120) el.scrollIntoView({ behavior: 'smooth' });
  };
  window.setTimeout(conferir, 1200);
  window.setTimeout(() => {
    conferir();
    eventos.forEach((e) => window.removeEventListener(e, marcar));
  }, 2500);
};
