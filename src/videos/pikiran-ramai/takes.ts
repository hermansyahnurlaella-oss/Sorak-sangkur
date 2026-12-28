// PIKIRAN-RAMAI camera: one take per beat, hard cuts/dissolves via look.ts.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  hookboard: [[1.15, 1.55, 6.55], 0.55],
  antreboard: [[1.05, 1.25, 6.55], 0.55],
  sepiboard: [[1.05, 1.25, 6.55], 0.55],
  waspadaboard: [[1.05, 1.25, 6.55], 0.55],
  solusiboard: [[1.05, 1.25, 6.55], 0.55],
  kesimpulanboard: [[1.05, 1.25, 6.55], 0.55],
  tidurboard: [[1.05, 1.25, 6.55], 0.55],
};
export const TAKES: Take[] = [
  {name: 'hook', why: 'siang tenang, malam semua masalah antre; otak rapat mendadak', keys: [
    K(R.hook, ['udinFinal', 'prop:hookboard'], 'MS', 14, 4, 42, {push: 1.08}),
    K(T('hook', 'kepala?'), 'udinFinal', 'MCU', 8, 2, 40, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.05})]},
  {name: 'antre', why: 'tagihan, chat, kata lama ikut antre; "besok saja" ditolak otak', keys: [
    K(R.antre, ['udinFinal', 'prop:antreboard'], 'MS', -14, 4, 42, {push: 1.06}),
    K(T('antre', 'Bahkan'), ['udinFinal', 'prop:antreboard'], 'MS', -12, 3, 42, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.04}),
    K(T('antre', "'Besok"), 'udinFinal', 'MCU', -6, 2, 40, {move: 'push', lead: 0.4, dur: 1.0, push: 1.04})]},
  {name: 'sepi', why: 'siang otak sibuk, malam sepi baru sempat membuka antrean', keys: [
    K(R.sepi, ['udinFinal', 'prop:sepiboard'], 'MS', 14, 4, 42, {push: 1.06}),
    K(T('sepi', 'notifikasi.'), 'udinFinal', 'MCU', -8, 3, 42, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.03, creep: 0}),
    K(T('sepi', 'Malam'), ['udinFinal', 'prop:sepiboard'], 'MS', 12, 3, 42, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.04})]},
  {name: 'waspada', why: 'otak berjaga-jaga; jam dua pagi masalah kecil terasa gunung', keys: [
    K(R.waspada, ['udinFinal', 'prop:waspadaboard'], 'MS', -14, 4, 42, {push: 1.06}),
    K(T('waspada', 'dua'), 'udinFinal', 'MCU', -8, 3, 42, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.05}),
    K(T('waspada', 'gunung.'), ['udinFinal', 'prop:waspadaboard'], 'MS', -12, 3, 42, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.04})]},
  {name: 'solusi', why: 'tulis daftar besok di kertas, titipkan urusan sebelum tidur', keys: [
    K(R.solusi, ['udinFinal', 'prop:solusiboard'], 'MS', -14, 4, 42, {push: 1.05}),
    K(T('solusi', 'kertas.'), 'udinFinal', 'MCU', -8, 3, 42, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.05}),
    K(T('solusi', 'dicatat,'), ['udinFinal', 'prop:solusiboard'], 'MS', -12, 3, 42, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.04})]},
  {name: 'tidur', why: 'kesimpulan otak baru sempat memproses saat sepi, lalu tidur tenang', keys: [
    K(R.tidur, ['udinFinal', 'prop:kesimpulanboard'], 'MS', 12, 3, 42, {push: 1.03}),
    K(T('tidur', 'Titipkan'), 'udinFinal', 'MCU', 8, 2, 40, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.03}),
    K(T('tidur', 'malam'), ['udinFinal', 'prop:tidurboard'], 'FS', 12, 4, 44, {move: 'pull', lead: 0.6, dur: 2.0, push: 1.01, creep: 1})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
