// Avaliações da seção "O que dizem sobre a ..." (site do cliente).
// Só a nota real do perfil no Google, com a data em que foi conferida (js/casa.config.js, notaGoogle).
// Os textos das avaliações NÃO são copiados para o site: os botões levam ao Google.

import { CASA } from './casa.config.js';

export const AVALIACOES = {
  resumo: { nota: CASA.notaGoogle.nota, total: CASA.notaGoogle.total, conferidoEm: CASA.notaGoogle.conferidoEm },
  urlVer: CASA.perfilGoogle,
  urlAvaliar: CASA.linkAvaliacao,
};
