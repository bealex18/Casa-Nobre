import test from 'node:test';
import { existsSync } from 'node:fs';
import assert from 'node:assert/strict';
import { CASA } from '../js/casa.config.js';
import { resumoPedido, normalizarServicos, sobrepoe, motivoIndisponivel, horariosLivres, precoParaCentavos, diaAberto, diasDaJanela, gradeHorarios, avisoEncaixe } from '../js/regras.js';
import { minParaHora } from '../js/util.js';

const [naldo, val] = CASA.equipe;
const DIA = '2026-12-17'; // quinta-feira
const SABADO = '2026-12-19';

test('combo Corte + Barba usa preço fechado e soma duração', () => {
  const p = resumoPedido(['corte', 'barba']);
  assert.equal(p.duracaoMin, 60);
  assert.equal(p.precoCentavos, 8000);
  assert.ok(Number.isInteger(p.precoCentavos));
});

test('de 1 a 3 serviços, sem repetir, na ordem da tabela', () => {
  assert.equal(normalizarServicos([]), null);
  assert.equal(normalizarServicos(['barba', 'corte', 'corte']), null);
  assert.deepEqual(normalizarServicos(['sobrancelha', 'barba', 'corte']), ['corte', 'barba', 'sobrancelha']);
  assert.equal(normalizarServicos(['x']), null);
});

test('intervalos encostados não se sobrepõem', () => {
  assert.equal(sobrepoe(840, 870, 870, 900), false);
  assert.equal(sobrepoe(840, 870, 860, 900), true);
});

test('domingo fechado, segunda aberto', () => {
  assert.equal(diaAberto('2026-12-20'), false);
  assert.equal(diaAberto('2026-12-21'), true);
});

test('pausa do barbeiro e ocupado bloqueiam', () => {
  // A casa não informou pausas; o teste usa uma pausa só aqui para conferir a regra.
  const comPausa = { ...naldo, pausas: [{ inicio: '13:00', fim: '14:00', rotulo: 'Almoço' }] };
  const base = { barbeiro: comPausa, dia: DIA, duracaoMin: 30, agendamentos: [], agora: { dia: DIA, minutos: 600 } };
  assert.equal(motivoIndisponivel({ ...base, hora: '13:00' }), 'pausa');
  assert.equal(motivoIndisponivel({ ...base, hora: '09:00' }), 'passou');
  assert.equal(motivoIndisponivel({ ...base, hora: '19:15' }), 'fora-do-expediente');
  const ag = [{ id: 'a', barbeiroId: naldo.id, inicio: `${DIA}T15:00:00-03:00`, duracaoMin: 60, status: 'agendado' }];
  assert.equal(motivoIndisponivel({ ...base, hora: '15:30', agendamentos: ag }), 'ocupado');
  assert.equal(motivoIndisponivel({ ...base, hora: '16:00', agendamentos: ag }), null);
  const cancelado = [{ ...ag[0], status: 'cancelado' }];
  assert.equal(motivoIndisponivel({ ...base, hora: '15:30', agendamentos: cancelado }), null);
});

test('"sem preferência" devolve a união dos barbeiros', () => {
  const agora = { dia: DIA, minutos: 600 };
  const ag = [{ id: 'a', barbeiroId: naldo.id, inicio: `${DIA}T13:00:00-03:00`, duracaoMin: 30, status: 'agendado' }];
  const um = horariosLivres({ barbeiroId: naldo.id, dia: DIA, duracaoMin: 30, agendamentos: ag, agora });
  const todos = horariosLivres({ barbeiroId: 'qualquer', dia: DIA, duracaoMin: 30, agendamentos: ag, agora });
  assert.ok(!um.some((x) => x.hora === '13:00'), 'Naldo ocupado às 13:00');
  const t13 = todos.find((x) => x.hora === '13:00');
  assert.ok(t13, 'outro barbeiro livre às 13:00');
  assert.equal(t13.barbeiroId, val.id);
  assert.ok(todos.length >= um.length);
});

test('dias úteis: 9h às 19h30, último horário de 30 min às 19:00', () => {
  const grade = gradeHorarios(DIA).map(minParaHora);
  assert.equal(grade[0], '09:00');
  assert.equal(grade.at(-1), '19:00');
  const base = { barbeiro: naldo, dia: '2026-12-18', duracaoMin: 30, agendamentos: [] };
  assert.equal(motivoIndisponivel({ ...base, hora: '19:00' }), null);
  assert.equal(motivoIndisponivel({ ...base, hora: '19:30' }), 'fora-do-expediente');
  assert.equal(motivoIndisponivel({ ...base, hora: '08:30' }), 'fora-do-expediente');
  assert.equal(motivoIndisponivel({ ...base, hora: '19:00', duracaoMin: 60 }), 'fora-do-expediente');
});

test('sábado: abre 7h30 e fecha 17h', () => {
  assert.equal(diaAberto(SABADO), true);
  const grade = gradeHorarios(SABADO).map(minParaHora);
  assert.equal(grade[0], '07:30');
  assert.equal(grade.at(-1), '16:30');
  const base = { barbeiro: naldo, dia: SABADO, duracaoMin: 30, agendamentos: [] };
  assert.equal(motivoIndisponivel({ ...base, hora: '07:30' }), null);
  assert.equal(motivoIndisponivel({ ...base, hora: '07:00' }), 'fora-do-expediente');
  assert.equal(motivoIndisponivel({ ...base, hora: '16:30' }), null);
  assert.equal(motivoIndisponivel({ ...base, hora: '17:00' }), 'fora-do-expediente');
  assert.equal(motivoIndisponivel({ ...base, hora: '16:30', duracaoMin: 60 }), 'fora-do-expediente');
  const livres = horariosLivres({ barbeiroId: 'qualquer', dia: SABADO, duracaoMin: 70, agendamentos: [], agora: null });
  assert.equal(livres[0].hora, '07:30');
  assert.equal(livres.at(-1).hora, '15:30', 'Completo (70 min) termina até 17h');
  assert.ok(avisoEncaixe({ barbeiro: naldo, dia: SABADO, hora: '16:30', duracaoMin: 60, agendamentos: [] }).avisos.some((t) => t.includes('17:00')));
});

test('dias fechados: 25/12/2026 e 01/01/2027 não abrem e não entram na janela', () => {
  assert.deepEqual(CASA.horario.diasFechados, ['2026-12-25', '2027-01-01']);
  for (const dia of ['2026-12-25', '2027-01-01']) {
    assert.equal(diaAberto(dia), false, dia);
    assert.deepEqual(gradeHorarios(dia), []);
    assert.equal(horariosLivres({ barbeiroId: 'qualquer', dia, duracaoMin: 30, agendamentos: [], agora: null }).length, 0);
    assert.equal(motivoIndisponivel({ barbeiro: naldo, dia, hora: '10:00', duracaoMin: 30, agendamentos: [] }), 'fechado');
  }
  const janela = diasDaJanela(DIA);
  assert.ok(!janela.includes('2026-12-25') && !janela.includes('2027-01-01'));
  assert.ok(janela.includes('2026-12-24') && janela.includes('2026-12-26'));
});

test('equipe: Naldo, Val, Michel e Victor, sem pausa inventada', () => {
  assert.deepEqual(CASA.equipe.map((b) => b.nome), ['Naldo', 'Val', 'Michel', 'Victor']);
  for (const b of CASA.equipe) {
    assert.equal(b.tag, 'Barbeiro');
    assert.deepEqual(b.pausas, []);
    const n = b.nome.toLowerCase();
    assert.equal(b.foto, `assets/img/equipe/equipe-${n}.webp`);
    assert.equal(b.avatar, `assets/img/equipe/equipe-${n}-avatar.webp`);
    for (const f of [b.foto, b.avatar]) assert.ok(existsSync(new URL(`../${f}`, import.meta.url)), f);
  }
  assert.equal(new Set(CASA.equipe.map((b) => b.id)).size, 4);
});

test('preço digitado vira centavos', () => {
  assert.equal(precoParaCentavos('55,90'), 5590);
  assert.equal(precoParaCentavos('55.90'), 5590);
  assert.equal(precoParaCentavos('1.234,50'), 123450);
  assert.equal(precoParaCentavos('R$ 80'), 8000);
});
