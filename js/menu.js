// Menu do topo (site do cliente): no celular e tablet, o botão abre e fecha a lista de seções.
// Fecha ao clicar num link, fora do menu ou com Esc (o foco volta ao botão). Usa aria-expanded.
// A rolagem suave até a seção fica no CSS (scroll-behavior), desligada com prefers-reduced-motion.

const nav = document.getElementById('topbar');
const botao = document.getElementById('nav-toggle');
const menu = document.getElementById('nav-menu');

if (nav && botao && menu) {
  const aberto = () => botao.getAttribute('aria-expanded') === 'true';
  const abrir = () => {
    menu.hidden = false;
    botao.setAttribute('aria-expanded', 'true');
    botao.setAttribute('aria-label', 'Fechar menu');
    nav.classList.add('is-open');
  };
  const fechar = (devolverFoco = false) => {
    if (!aberto()) return;
    menu.hidden = true;
    botao.setAttribute('aria-expanded', 'false');
    botao.setAttribute('aria-label', 'Abrir menu');
    nav.classList.remove('is-open');
    if (devolverFoco) botao.focus();
  };

  botao.addEventListener('click', () => {
    if (aberto()) fechar();
    else {
      abrir();
      menu.querySelector('a')?.focus();
    }
  });
  menu.addEventListener('click', (e) => {
    if (e.target.closest('a')) fechar();
  });
  document.addEventListener('click', (e) => {
    if (aberto() && !nav.contains(e.target)) fechar();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && aberto()) fechar(true);
  });
  // Tela larga o bastante para os links: o menu suspenso some.
  matchMedia('(min-width: 1000px)').addEventListener('change', (e) => e.matches && fechar());
}
