# The Brothers Barbershop · demonstração de site e painel de agendamento

Demonstração para a The Brothers Barbershop (Av. Dr. Moraes Salles, 552 · Centro, Campinas - SP), com a equipe, as fotos, o endereço, o horário e a nota no Google reais da casa.
A agenda, os clientes e os preços são de exemplo. Tudo roda no navegador (simulação local): nada é enviado a servidor e nenhuma mensagem de WhatsApp sai sozinha.

- `/` site do cliente: serviços e combos, equipe, horários livres, galeria, nota no Google, mapa e agendamento em 4 etapas (serviço, barbeiro, horário, dados).
- `/painel/` painel da barbearia: PIN `1234` ou "Entrar na demo (1 clique)". Perfil de dono (casa toda) ou de cada barbeiro (só a própria agenda).
- `/termos/` termos simplificados.

Projeto independente da demo Rafa Barbeiro. Nada da Rafa foi alterado.

## Rodar no computador

Sem build. Sirva a pasta com qualquer servidor estático (ES modules não funcionam em `file://`):

```bash
python3 -m http.server 8765
```

Abra http://localhost:8765/ e http://localhost:8765/painel/.

Testes das regras e do repositório (Node 20+):

```bash
npm test
```

## Trocar a identidade da casa

Tudo fica em `js/casa.config.js`. O HTML não tem o nome da casa escrito.

- `nome`, `nomeCurto`, `endereco`, `enderecoRota`, `bairro`, `cidade`, `lat`, `lng`, `perfilGoogle`
- `logo`: `arquivo` (`assets/img/marca/logo.png`), `icone32`, `icone180`, `icone512` (aba e celular). Sem arquivo, vale o `monograma` (TB). O `painel/manifest.webmanifest` aponta para os mesmos PNGs: troque lá também.
  **Pendente:** a logo recebida tem só 150×150 px; peça a versão em alta e refaça os ícones (ver `assets/img/CREDITS.md`).
- `corMarca` e `corMarcaTexto`: dourado da logo (`#CEA468`) com texto `#111111`. Não use amarelo: `#FFD400` é o status "novo pelo site".
- `horario.semana`: abertura e fechamento de cada dia da semana (`null` = fechado). Hoje: segunda a sexta 9h às 19h30, sábado 7h30 às 17h, domingo fechado.
- `horario.diasFechados`: feriados em que a casa não abre (`2026-12-25`, `2027-01-01`). Os textos do site ficam em `horario.linhas`, `texto` e `textoFeriados`: mantenha iguais à semana.
- `telefone`, `whatsapp` (só dígitos com 55), `instagram` e `linkAvaliacao` (link do Google para avaliar)
- `notaGoogle`: nota, total de avaliações e data em que foi conferida no Google. Os textos das avaliações não vão para o site.
- `equipe`: nome, etiqueta, fotos e pausas de cada barbeiro (Naldo, Val, Michel e Victor; a casa não informou pausas)
- `heroImagem`, `faixa` e `galeria`: só fotos da casa, em `assets/img/galeria/`. A galeria é um mosaico em colunas: cada foto entra na proporção original (informe `width` e `height` do arquivo). Novas fotos: WebP, até 900 px de largura, sem EXIF.
- Menu do topo: links fixos para as seções (`index.html`), WhatsApp e "Agendar" vêm da config; o menu do celular fica em `js/menu.js`.
- `servicos` e `combos`: duração e preço de exemplo em centavos

Fotos da equipe: 4:5, em `assets/img/equipe/`.

## O que é real e o que é simulado

- Real: nome, logo, endereço, mapa, telefone, WhatsApp, Instagram, horário, equipe, fotos e a nota no Google (4,9 com 87 avaliações, conferida em 17/12/2026).
- Simulado: agenda, clientes (nomes inventados, telefones na faixa (19) 90000-00XX) e preços. Os dados ficam só no aparelho.
- WhatsApp na demo: o botão do rodapé abre o WhatsApp da casa. Os botões que falam com clientes no painel e o "Avisar no WhatsApp" depois de agendar abrem **sem destinatário**, para nenhuma mensagem de teste chegar a alguém por engano.

## Como os dados funcionam

- `js/repo.js` é a única porta para os dados. Só ele usa `localStorage`.
- IDs UUID, datas ISO 8601 (`2026-12-17T14:00:00-03:00`), valores em centavos.
- Regras puras (horários livres, sobreposição, combos) em `js/regras.js`.
- Dados de exemplo em `js/seed.js`: refeitos a cada dia e pelo botão "Reiniciar demo".
- Relógio da demo: data de hoje, hora simulada 14:00. Domingo e feriado (dia fechado) viram o próximo dia aberto.
- Chaves no navegador: `thebrothers.demo.v1` (localStorage) e `thebrothers.painel.*` (sessionStorage).
- Plano para ligar ao Supabase: `SUPABASE-PLANO.md` (só documentação).

## Publicar na Vercel

Projeto novo na Vercel, apontando para este repositório:

1. Add New Project, importe o repositório.
2. Root Directory: a raiz (padrão).
3. Framework Preset: Other. Sem build command, sem output directory.
4. Deploy.

`vercel.json` e `.vercelignore` escondem `tests/`, `README.md`, `SUPABASE-PLANO.md` e `package.json` do site publicado e marcam tudo como `noindex`.

## Créditos

Ver `assets/img/CREDITS.md`. Feito pela GBA Systems.
