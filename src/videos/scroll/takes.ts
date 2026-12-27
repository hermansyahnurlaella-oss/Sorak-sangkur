// SCROLL camera: one take per beat, hard cuts/dissolves via look.ts.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  hookboard: [[1.15, 1.55, 6.55], 0.55],
  scrollboard: [[1.05, 1.25, 6.55], 0.55],
  hadiahboard: [[1.05, 1.25, 6.55], 0.55],
  cahayaboard: [[1.05, 1.25, 6.55], 0.55],
  solusiboard: [[1.05, 1.25, 6.55], 0.55],
  kesimpulanboard: [[1.05, 1.25, 6.55], 0.55],
  tidurboard: [[1.05, 1.25, 6.55], 0.55],
};
export const TAKES: Take[] = [
  {name: 'hook', why: 'niat tidur jam sepuluh, scroll sampai jam satu', keys: [
    K(R.hook, ['udinFinal', 'prop:hookboard'], 'MS', 14, 4, 42, {push: 1.08}),
    K(T('hook', 'satu'), 'udinFinal', 'MCU', 8, 2, 40, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.05})]},
  {name: 'scroll', why: 'menguap tapi jari terus geser; satu video seperti satu kerupuk', keys: [
    K(R.scroll, ['udinFinal', 'prop:scrollboard'], 'MS', -14, 4, 42, {push: 1.06}),
    K(T('scroll', "'Satu"), 'udinFinal', 'MCU', -6, 2, 40, {move: 'push', lead: 0.4, dur: 1.0, push: 1.04}),
    K(T('scroll', 'kerupuk:'), ['udinFinal', 'prop:scrollboard'], 'MS', -12, 3, 42, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.04})]},
  {name: 'hadiah', why: 'hadiah kecil tak terduga: lucu, mengejutkan, biasa saja', keys: [
    K(R.hadiah, ['udinFinal', 'prop:hadiahboard'], 'MS', 14, 4, 42, {push: 1.06}),
    K(T('hadiah', 'lucu,'), 'udinFinal', 'MCU', 8, 2, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.04}),
    K(T('hadiah', 'penasaran'), ['udinFinal', 'prop:hadiahboard'], 'MS', 12, 3, 42, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.05})]},
  {name: 'cahaya', why: 'cahaya HP sinyal siang; takut ketinggalan', keys: [
    K(R.cahaya, ['udinFinal', 'prop:cahayaboard'], 'MS', -14, 4, 42, {push: 1.06}),
    K(T('cahaya', 'melek.'), 'udinFinal', 'MCU', -8, 3, 42, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.05}),
    K(T('cahaya', 'penting,'), ['udinFinal', 'prop:cahayaboard'], 'MS', -12, 3, 42, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.04})]},
  {name: 'solusi', why: 'jauhkan HP, mode jangan ganggu, ganti scroll terakhir', keys: [
    K(R.solusi, ['udinFinal', 'prop:solusiboard'], 'MS', -14, 4, 42, {push: 1.05}),
    K(T('solusi', 'kasur,'), 'udinFinal', 'MCU', -8, 3, 42, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.05}),
    K(T('solusi', 'menenangkan.'), ['udinFinal', 'prop:solusiboard'], 'MS', -12, 3, 42, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.04})]},
  {name: 'tidur', why: 'kesimpulan jauhkan pemicunya, lalu tidur lebih awal', keys: [
    K(R.tidur, ['udinFinal', 'prop:kesimpulanboard'], 'MS', 12, 3, 42, {push: 1.03}),
    K(T('tidur', 'Menang'), 'udinFinal', 'MCU', 8, 2, 40, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.03}),
    K(T('tidur', 'Malam'), ['udinFinal', 'prop:tidurboard'], 'FS', 12, 4, 44, {move: 'pull', lead: 0.6, dur: 2.0, push: 1.01, creep: 1})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
