// =====================================================================
// CONFIGURAÇÃO DA CASA (arquivo único de identidade)
// Tudo que muda de uma barbearia para outra fica aqui: nome, logo, cor de marca,
// endereço, horários, WhatsApp, link de avaliação, equipe e serviços.
// Nenhum nome da casa está escrito direto no HTML: as páginas leem daqui.
// Este arquivo roda no navegador e no Node (testes): sem DOM, sem storage.
// =====================================================================

export const CASA = Object.freeze({
  // ---------- Identidade ----------
  nome: 'The Brothers Barbershop',
  nomeCurto: 'The Brothers',
  desde: 2000, // "Since 2000", conforme a logo
  bairro: 'Centro',
  cidade: 'Campinas',

  // Logo: arquivo da logo e os ícones da aba e do celular.
  // A logo recebida tem só 150x150 px (os ícones de 180 e 512 são ampliações dela).
  // PENDENTE: pedir à casa a logo em alta resolução (PNG ou SVG) e refazer os ícones.
  // Com `arquivo` vazio, o site desenha o monograma provisório (iniciais num círculo escuro).
  logo: {
    arquivo: 'assets/img/marca/logo.png',
    icone32: 'assets/img/marca/logo-32.png',
    icone180: 'assets/img/marca/logo-180.png',
    icone512: 'assets/img/marca/logo-512.png',
    monograma: 'TB',
    alt: 'Logo da The Brothers Barbershop',
  },

  // Cor de marca (botões principais): o dourado da logo, com texto escuro em cima (contraste 8,2:1).
  // NÃO use amarelo: #FFD400 é a cor fixa de "novo pelo site" no painel.
  corMarca: '#CEA468',
  corMarcaTexto: '#111111',

  // Endereço real. lat/lng do perfil no Google, usados no mapa e nos botões de rota.
  endereco: 'Av. Dr. Moraes Salles, 552 · Centro, Campinas - SP, 13010-000',
  // Mesmo endereço em texto corrido: copiado no botão da 99 e enviado ao Uber.
  enderecoRota: 'Av. Dr. Moraes Salles, 552 - Centro, Campinas - SP, 13010-000',
  lat: -22.9078528,
  lng: -47.0588698,
  // Perfil da casa no Google (botão "Google Maps" e "Ver avaliações no Google").
  perfilGoogle: 'https://www.google.com/maps/search/?api=1&query=The%20Brothers%20Barbershop&query_place_id=ChIJec5-tezJyJQRx2zNASmrkCQ',

  // Telefone fixo, que também é o WhatsApp da casa (consta na bio do Instagram).
  telefone: '551932330987', // só dígitos com DDI, para o link tel:
  telefoneExibicao: '(19) 3233-0987',
  whatsapp: '551932330987', // só dígitos com DDI
  whatsappExibicao: '(19) 3233-0987',
  instagram: { url: 'https://www.instagram.com/thebrothersbarber.shop/', usuario: '@thebrothersbarber.shop' },

  // Nota real no Google, com a data em que foi conferida. Atualize os três juntos.
  // Os textos das avaliações NÃO são copiados para o site: os botões levam ao Google.
  notaGoogle: { nota: 4.9, total: 87, conferidoEm: '2026-12-17' },
  // Link de avaliação do Google ("Avalie a gente no Google").
  linkAvaliacao: 'https://search.google.com/local/writereview?placeid=ChIJec5-tezJyJQRx2zNASmrkCQ',

  // Contato comercial da GBA Systems (B2B). Vazio = botão oculto.
  whatsappComercial: '',

  // ---------- Funcionamento ----------
  // semana: um item por dia, 0 = domingo ... 6 = sábado. null = fechado.
  // diasFechados: datas em que a casa não abre (feriados), "AAAA-MM-DD".
  // Sem pausa fixa de almoço: cada barbeiro pode ter pausa própria (equipe[].pausas).
  horario: {
    semana: [
      null, // domingo
      { abre: '09:00', fecha: '19:30' }, // segunda
      { abre: '09:00', fecha: '19:30' }, // terça
      { abre: '09:00', fecha: '19:30' }, // quarta
      { abre: '09:00', fecha: '19:30' }, // quinta
      { abre: '09:00', fecha: '19:30' }, // sexta
      { abre: '07:30', fecha: '17:00' }, // sábado
    ],
    diasFechados: ['2026-12-25', '2027-01-01'],
    // Textos do site (mantenha iguais à semana acima).
    linhas: [
      ['Segunda a sexta', '9h às 19h30'],
      ['Sábado', '7h30 às 17h'],
      ['Domingo', 'Fechado'],
    ],
    texto: 'Segunda a sexta, 9h às 19h30. Sábado, 7h30 às 17h',
    textoFechado: 'Domingo fechado',
    textoFeriados: 'Fechado em 25/12 e 01/01',
  },
  intervaloGradeMin: 30, // horários oferecidos de 30 em 30 minutos
  janelaDias: 30, // o cliente marca de hoje até 29 dias à frente
  maxServicosPorPedido: 3,
  observacoesMax: 300,
  diasParaSumido: 30, // mais que isso sem voltar = cliente sumido
  fuso: 'America/Sao_Paulo',
  offsetIso: '-03:00', // fuso fixo de Brasília (sem horário de verão desde 2019)

  // ---------- Equipe ----------
  // id: string estável (UUID). foto: 4:5. avatar: quadrado 160px.
  // pausas: intervalos sem atendimento, próprios de cada barbeiro (opcional). Nenhuma informada pela casa.
  equipe: [
    {
      id: '6f1c2a4e-1b7d-4c55-9a10-0a1b2c3d4e01',
      nome: 'Naldo',
      tag: 'Barbeiro',
      foto: 'assets/img/equipe/equipe-naldo.webp',
      avatar: 'assets/img/equipe/equipe-naldo-avatar.webp',
      fotoAlt: 'Naldo, barbeiro de barba e colete preto, passando a navalha na cabeça de um cliente',
      whatsapp: '',
      pausas: [],
    },
    {
      id: '6f1c2a4e-1b7d-4c55-9a10-0a1b2c3d4e02',
      nome: 'Val',
      tag: 'Barbeiro',
      foto: 'assets/img/equipe/equipe-val.webp',
      avatar: 'assets/img/equipe/equipe-val-avatar.webp',
      fotoAlt: 'Val, barbeiro de óculos e camiseta preta, fazendo a barba de um cliente reclinado na cadeira',
      whatsapp: '',
      pausas: [],
    },
    {
      id: '6f1c2a4e-1b7d-4c55-9a10-0a1b2c3d4e03',
      nome: 'Michel',
      tag: 'Barbeiro',
      foto: 'assets/img/equipe/equipe-michel.webp',
      avatar: 'assets/img/equipe/equipe-michel-avatar.webp',
      fotoAlt: 'Michel, barbeiro de braços tatuados, sentado na cadeira de barbeiro com uma caneca na mão',
      whatsapp: '',
      pausas: [],
    },
    {
      id: '6f1c2a4e-1b7d-4c55-9a10-0a1b2c3d4e04',
      nome: 'Victor',
      tag: 'Barbeiro',
      foto: 'assets/img/equipe/equipe-victor.webp',
      avatar: 'assets/img/equipe/equipe-victor-avatar.webp',
      fotoAlt: 'Victor, barbeiro de barba e óculos, cortando o cabelo cacheado de um cliente',
      whatsapp: '',
      pausas: [],
    },
  ],

  // ---------- Serviços (sem preço no site; valores de exemplo só no painel) ----------
  // precoCentavos: valor de EXEMPLO, inteiro em centavos.
  servicos: [
    { id: 'a1e0c001-0000-4000-8000-000000000001', slug: 'corte', nome: 'Corte', duracaoMin: 30, precoCentavos: 5000, descricao: 'Máquina e tesoura, acabamento na navalha.' },
    { id: 'a1e0c001-0000-4000-8000-000000000002', slug: 'barba', nome: 'Barba', duracaoMin: 30, precoCentavos: 4000, descricao: 'Barba desenhada, toalha quente e navalha.' },
    { id: 'a1e0c001-0000-4000-8000-000000000003', slug: 'sobrancelha', nome: 'Sobrancelha', duracaoMin: 10, precoCentavos: 2000, descricao: 'Limpeza e alinhamento na navalha.' },
  ],

  // Combos: preço de exemplo da combinação (sai mais barato que a soma). servicos = slugs.
  // Combinação que não estiver aqui vale a soma dos serviços.
  combos: [
    { id: 'c0b0c001-0000-4000-8000-000000000001', servicos: ['corte', 'barba'], nome: 'Corte + Barba', precoCentavos: 8000 },
    { id: 'c0b0c001-0000-4000-8000-000000000002', servicos: ['corte', 'sobrancelha'], nome: 'Corte + Sobrancelha', precoCentavos: 6500 },
    { id: 'c0b0c001-0000-4000-8000-000000000003', servicos: ['barba', 'sobrancelha'], nome: 'Barba + Sobrancelha', precoCentavos: 5500 },
    { id: 'c0b0c001-0000-4000-8000-000000000004', servicos: ['corte', 'barba', 'sobrancelha'], nome: 'Completo', precoCentavos: 9500 },
  ],

  // ---------- Imagem do topo (hero) ----------
  // Foto em retrato (4:5): moldura vertical à direita no desktop; no celular, atrás do texto.
  heroImagem: {
    src: 'assets/img/galeria/ambiente-bancada.webp',
    width: 685,
    height: 857,
    alt: 'Bancada da barbearia com máquinas, tesouras, pentes, escova e borrifador em forma de caveira',
  },

  // ---------- Faixa larga entre Serviços e Equipe ----------
  faixa: {
    src: 'assets/img/galeria/equipe-em-acao.webp',
    width: 1536,
    height: 1024,
    alt: 'Naldo, Victor e Val atendendo clientes na barbearia',
  },

  // ---------- Galeria (só fotos da casa) ----------
  // Mosaico em colunas: cada foto na proporção original (width/height = tamanho do arquivo).
  // Para trocar, ponha o WebP (até 900px de largura, sem EXIF) em assets/img/galeria/ e edite esta lista.
  galeria: [
    { src: 'assets/img/galeria/michel-cadeira.webp', width: 690, height: 840, alt: 'Michel sentado na cadeira de barbeiro com uma caneca na mão' },
    { src: 'assets/img/galeria/ambiente-salao-hexagonal.webp', width: 756, height: 1344, alt: 'Corredor de cadeiras de barbeiro sob o teto com luzes em hexágono e parede de tijolos à vista' },
    { src: 'assets/img/galeria/ambiente-quadros-f1.webp', width: 638, height: 843, alt: 'Três quadros de Fórmula 1 na parede, com piloto brasileiro e carros de corrida' },
    { src: 'assets/img/galeria/equipe-em-acao.webp', width: 1536, height: 1024, alt: 'Naldo, Victor e Val atendendo clientes' },
    { src: 'assets/img/galeria/ambiente-sala-espera.webp', width: 900, height: 1596, alt: 'Sala de espera com sofás Chesterfield de couro preto e quadros iluminados na parede' },
    { src: 'assets/img/galeria/ambiente-bancada.webp', width: 685, height: 857, alt: 'Bancada com máquinas, tesouras, pentes, escova e borrifador em forma de caveira' },
    { src: 'assets/img/galeria/ambiente-salao-bicicleta.webp', width: 756, height: 1344, alt: 'Salão com cadeiras de barbeiro, bicicleta vermelha presa na coluna e bar com geladeira ao fundo' },
    { src: 'assets/img/galeria/ambiente-quadro-boxe.webp', width: 637, height: 856, alt: 'Quadro colorido de um boxeador com luvas vermelhas na parede da barbearia' },
    { src: 'assets/img/galeria/ambiente-lavatorios.webp', width: 756, height: 1344, alt: 'Sofás de couro preto, banquetas listradas e os lavatórios ao fundo' },
  ],

  // ---------- Só da demonstração ----------
  demo: {
    pin: '1234',
    horaSimulada: '14:00', // "agora" simulado no dia da demo
    chaveStorage: 'thebrothers.demo.v1',
  },
});

// ---------- Ajudas de leitura (puras) ----------
export const barbeiroPorId = (id) => CASA.equipe.find((b) => b.id === id) || null;
export const servicoPorSlug = (slug) => CASA.servicos.find((s) => s.slug === slug) || null;
export const servicoPorId = (id) => CASA.servicos.find((s) => s.id === id) || null;

const BRL = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
// Valores sempre em centavos (inteiro) nos dados; só viram reais na tela.
export const formatarCentavos = (c) => BRL.format((Number(c) || 0) / 100);
