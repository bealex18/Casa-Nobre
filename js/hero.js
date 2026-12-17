// Imagem do topo (só o hero do site): lida da config, com srcset, preload e prioridade alta.
// Carregado no <head> para pedir a imagem antes do resto do site.
import { CASA } from './casa.config.js';

const H = CASA.heroImagem;
const alvo = document.getElementById('hero-media');
if (H && alvo) {
  const lista = (ext) => H.larguras.map((w) => `${H.base}-${w}.${ext} ${w}w`).join(', ');
  // Tamanho real desenhado: no desktop a foto passa um pouco do quadro de 62% (até ~86vw);
  // no celular e tablet ela é ampliada a 140% da largura para destacar as cadeiras.
  const sizes = '(min-width: 900px) 86vw, 140vw';
  const pre = document.createElement('link');
  Object.assign(pre, { rel: 'preload', as: 'image', type: 'image/webp', fetchPriority: 'high' });
  pre.setAttribute('imagesrcset', lista('webp'));
  pre.setAttribute('imagesizes', sizes);
  document.head.append(pre);

  const picture = document.createElement('picture');
  const webp = document.createElement('source');
  webp.type = 'image/webp';
  webp.srcset = lista('webp');
  webp.sizes = sizes;
  const img = document.createElement('img');
  img.className = 'hero__img';
  img.src = `${H.base}-${H.larguras[H.larguras.length - 1]}.jpg`;
  img.srcset = lista('jpg');
  img.sizes = sizes;
  img.width = H.width;
  img.height = H.height;
  img.alt = H.alt;
  img.decoding = 'async';
  img.fetchPriority = 'high';
  img.setAttribute('fetchpriority', 'high');
  picture.append(webp, img);
  alvo.style.setProperty('--foco-x', String(H.focoX ?? 0.5));
  alvo.style.setProperty('--img-ratio', String(H.width / H.height));
  const rot = document.createElement('span');
  rot.className = 'hero__media-tag';
  rot.textContent = H.rotulo || 'Imagem ilustrativa';
  alvo.replaceChildren(picture, rot);
  alvo.hidden = false;
}
