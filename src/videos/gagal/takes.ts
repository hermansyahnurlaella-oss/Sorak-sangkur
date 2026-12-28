// GAGAL camera: one take per beat, hard cuts/dissolves via look.ts.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  hookboard: [[1.15, 1.55, 6.55], 0.55],
  penontonboard: [[1.05, 1.25, 6.55], 0.55],
  maluboard: [[1.05, 1.25, 6.55], 0.55],
  databoard: [[1.05, 1.25, 6.55], 0.55],
  sibukboard: [[1.05, 1.25, 6.55], 0.55],
  cobaboard: [[1.05, 1.25, 6.55], 0.55],
  kesimpulanboard: [[1.05, 1.25, 6.55], 0.55],
  mulaiboard: [[1.05, 1.25, 6.55], 0.55],
};
export const TAKES: Take[] = [
  {name: 'hook', why: 'belum mulai sudah takut gagal, penontonnya pikiran sendiri', keys: [
    K(R.hook, ['udinFinal', 'prop:hookboard'], 'MS', 14, 4, 42, {push: 1.08}),
    K(T('hook', 'penontonnya'), 'udinFinal', 'MCU', 8, 2, 40, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.05})]},
  {name: 'penonton', why: 'bayangan semua tertawa vs tetangga sibuk harga cabai', keys: [
    K(R.penonton, ['udinFinal', 'prop:penontonboard'], 'MS', -14, 4, 42, {push: 1.06}),
    K(T('penonton', 'tertawa.'), 'udinFinal', 'MCU', -6, 2, 40, {move: 'push', lead: 0.4, dur: 1.0, push: 1.04}),
    K(T('penonton', 'cabai,'), ['udinFinal', 'prop:penontonboard'], 'MS', -12, 3, 42, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.04})]},
  {name: 'malu', why: 'otak membaca malu seperti bahaya; komentar terasa toa masjid', keys: [
    K(R.malu, ['udinFinal', 'prop:maluboard'], 'MS', 14, 4, 42, {push: 1.06}),
    K(T('malu', 'bahaya.'), 'udinFinal', 'MCU', 8, 2, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.04}),
    K(T('malu', 'toa'), ['udinFinal', 'prop:maluboard'], 'MS', 12, 3, 42, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.05})]},
  {name: 'data', why: 'gagal bukan cap di dahi, gagal cuma data', keys: [
    K(R.data, ['udinFinal', 'prop:databoard'], 'MS', -14, 4, 42, {push: 1.06}),
    K(T('data', 'dahi.'), 'udinFinal', 'MCU', -8, 3, 42, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.05}),
    K(T('data', 'data:'), ['udinFinal', 'prop:databoard'], 'MS', -12, 3, 42, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.04})]},
  {name: 'sibuk', why: 'orang lain sibuk cicilan, kerjaan, pikirannya sendiri', keys: [
    K(R.sibuk, ['udinFinal', 'prop:sibukboard'], 'MS', -14, 4, 42, {push: 1.05}),
    K(T('sibuk', 'cicilan,'), 'udinFinal', 'MCU', -8, 3, 42, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.05}),
    K(T('sibuk', 'depan.'), ['udinFinal', 'prop:sibukboard'], 'MS', -12, 3, 42, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.04})]},
  {name: 'coba', why: 'langkah kecil, kesimpulan bayangan kepala, mulai dulu', keys: [
    K(R.coba, ['udinFinal', 'prop:cobaboard'], 'MS', 12, 3, 42, {push: 1.03}),
    K(T('coba', 'Kesimpulannya,'), ['udinFinal', 'prop:kesimpulanboard'], 'MS', 10, 3, 42, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.03}),
    K(T('coba', 'Jadi'), ['udinFinal', 'prop:mulaiboard'], 'FS', 12, 4, 44, {move: 'pull', lead: 0.6, dur: 2.0, push: 1.01, creep: 1})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
