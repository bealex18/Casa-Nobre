// Seção de avaliações do site do cliente: a nota real no Google (com a data) e dois botões,
// "Ver avaliações no Google" e "Avalie a gente no Google". Só lê os dados de js/avaliacoes.js.

import { AVALIACOES } from './avaliacoes.js';

const SVG_NS = 'http://www.w3.org/2000/svg';
const STAR = 'M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5-4.8-4.6 6.6-.9z';
// Logo "G" do Google (cores oficiais, não mudam).
const G_PATHS = [
  ['#EA4335', 'M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z'],
  ['#4285F4', 'M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z'],
  ['#FBBC05', 'M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z'],
  ['#34A853', 'M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z'],
];

function el(tag, attrs = {}, ...kids) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === 'class') node.className = v;
    else if (k === 'text') node.textContent = v;
    else node.setAttribute(k, v === true ? '' : String(v));
  }
  node.append(...kids.filter(Boolean));
  return node;
}

function svg(viewBox, size, paths) {
  const s = document.createElementNS(SVG_NS, 'svg');
  s.setAttribute('viewBox', viewBox);
  s.setAttribute('width', String(size));
  s.setAttribute('height', String(size));
  s.setAttribute('focusable', 'false');
  s.setAttribute('aria-hidden', 'true');
  for (const [fill, d] of paths) {
    const p = document.createElementNS(SVG_NS, 'path');
    p.setAttribute('d', d);
    p.setAttribute('fill', fill);
    s.append(p);
  }
  return s;
}

// 'AAAA-MM-DD' para dd/mm/aaaa, sem depender do fuso.
export function formatDataBR(data) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(data || ''));
  return m ? `${m[3]}/${m[2]}/${m[1]}` : '';
}
const notaBR = (n) => Number(n).toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

function estrelas(nota) {
  const n = Math.max(0, Math.min(5, Math.round(Number(nota) || 0)));
  const wrap = el('span', { class: 'rv-stars', 'aria-hidden': 'true' });
  for (let i = 0; i < 5; i++) wrap.append(svg('0 0 24 24', 26, [[i < n ? '#FBBC04' : '#3a3a3a', STAR]]));
  return wrap;
}

function resumo({ nota, total, conferidoEm }) {
  return el(
    'div',
    { class: 'rv-score', role: 'group', 'aria-label': `Nota ${notaBR(nota)} de 5 no Google, com ${total} avaliações, conferida em ${formatDataBR(conferidoEm)}` },
    el('span', { class: 'rv-score__g' }, svg('0 0 48 48', 40, G_PATHS)),
    el('p', { class: 'rv-score__nota display', text: notaBR(nota) }),
    el('div', { class: 'rv-score__info' }, estrelas(nota), el('p', { class: 'rv-score__count' }, el('strong', { text: `${total} avaliações` }), ' no Google')),
    el('p', { class: 'rv-score__date', text: `Nota conferida no Google em ${formatDataBR(conferidoEm)}.` }),
  );
}

function link(a, url) {
  if (!a) return;
  if (!url) {
    a.hidden = true;
    return;
  }
  a.href = url;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
}

export function mountAvaliacoes(root = document.getElementById('avaliacoes'), dados = AVALIACOES) {
  if (!root) return;
  root.querySelector('[data-rv-summary]').replaceChildren(resumo(dados.resumo));
  link(root.querySelector('[data-rv-ver]'), dados.urlVer);
  link(root.querySelector('[data-rv-rate]'), dados.urlAvaliar);
}

if (typeof document !== 'undefined') mountAvaliacoes();
