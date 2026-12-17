// Rolagem sem barra visível (só visual): degradê nas bordas com mais conteúdo,
// arrastar com o mouse no desktop e, opcionalmente, setas discretas (abas de dia).
// Toque, trackpad, roda do mouse e teclado continuam com a rolagem nativa.
import { h, icon } from './ui.js';

const reduzido = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export function ativarRolagem(el, { setas = false } = {}) {
  if (!el || el.dataset.rolagem) return;
  el.dataset.rolagem = '1';
  const quadro = h('div', { class: `rola${setas ? ' rola--setas' : ''}` });
  el.parentNode.insertBefore(quadro, el);
  const fades = ['l', 'r', 't', 'b'].map((lado) => h('span', { class: `rola__fade rola__fade--${lado}`, 'aria-hidden': 'true' }));
  const passo = () => Math.max(160, el.clientWidth * 0.7);
  const rolar = (dx) => el.scrollBy({ left: dx, behavior: reduzido() ? 'auto' : 'smooth' });
  const prev = setas ? h('button', { class: 'rola__seta rola__seta--prev', type: 'button', 'aria-label': 'Ver datas anteriores', onclick: () => rolar(-passo()) }, icon('back', 16)) : null;
  const next = setas ? h('button', { class: 'rola__seta rola__seta--next', type: 'button', 'aria-label': 'Ver próximas datas', onclick: () => rolar(passo()) }, icon('next', 16)) : null;
  quadro.append(el, ...fades, ...[prev, next].filter(Boolean));

  const atualizar = () => {
    const maxX = el.scrollWidth - el.clientWidth;
    const maxY = el.scrollHeight - el.clientHeight;
    const temL = el.scrollLeft > 1;
    const temR = el.scrollLeft < maxX - 1;
    quadro.classList.toggle('tem-l', temL);
    quadro.classList.toggle('tem-r', temR);
    quadro.classList.toggle('tem-t', el.scrollTop > 1);
    quadro.classList.toggle('tem-b', el.scrollTop < maxY - 1);
    if (prev) prev.disabled = !temL;
    if (next) next.disabled = !temR;
  };
  el.addEventListener('scroll', atualizar, { passive: true });
  new ResizeObserver(atualizar).observe(el);
  new MutationObserver(() => requestAnimationFrame(atualizar)).observe(el, { childList: true, subtree: true });
  atualizar();

  // Arrastar com o mouse (clicar e segurar). Um arrasto não vira clique no que estiver embaixo.
  let ini = null;
  let arrastou = false;
  el.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    ini = { x: e.clientX, y: e.clientY, l: el.scrollLeft, t: el.scrollTop, id: e.pointerId };
    arrastou = false;
  });
  el.addEventListener('pointermove', (e) => {
    if (!ini) return;
    const dx = e.clientX - ini.x;
    const dy = e.clientY - ini.y;
    if (!arrastou && Math.hypot(dx, dy) < 6) return;
    if (!arrastou) {
      arrastou = true;
      el.classList.add('is-arrastando');
      try {
        el.setPointerCapture(ini.id);
      } catch {
        /* ponteiro já solto */
      }
    }
    el.scrollLeft = ini.l - dx;
    el.scrollTop = ini.t - dy;
  });
  const soltar = () => {
    if (!ini) return;
    ini = null;
    el.classList.remove('is-arrastando');
  };
  el.addEventListener('pointerup', soltar);
  el.addEventListener('pointercancel', soltar);
  el.addEventListener(
    'click',
    (e) => {
      if (!arrastou) return;
      arrastou = false;
      e.preventDefault();
      e.stopPropagation();
    },
    true,
  );
  return { atualizar };
}
