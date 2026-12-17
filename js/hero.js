// Imagem do topo (só o hero do site): foto em retrato lida da config, com preload e prioridade alta.
// Desktop: moldura vertical à direita do texto. Celular: a foto fica atrás do texto, escurecida (CSS).
// Carregado no <head> para pedir a imagem antes do resto do site.
import { CASA } from './casa.config.js';

const H = CASA.heroImagem;
const alvo = document.getElementById('hero-media');
if (H && alvo) {
  const pre = document.createElement('link');
  Object.assign(pre, { rel: 'preload', as: 'image', href: H.src, type: 'image/webp', fetchPriority: 'high' });
  document.head.append(pre);

  const img = document.createElement('img');
  img.className = 'hero__img';
  img.src = H.src;
  img.width = H.width;
  img.height = H.height;
  img.alt = H.alt;
  img.decoding = 'async';
  img.fetchPriority = 'high';
  img.setAttribute('fetchpriority', 'high');
  alvo.style.setProperty('--img-ratio', `${H.width} / ${H.height}`);
  alvo.replaceChildren(img);
  alvo.hidden = false;
}
