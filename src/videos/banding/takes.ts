// BANDING camera: one take per beat, hard cuts/dissolves via look.ts.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  hookboard: [[1.15, 1.55, 6.55], 0.55],
  lihatboard: [[1.05, 1.25, 6.55], 0.55],
  penggarisboard: [[1.05, 1.25, 6.55], 0.55],
  ikanboard: [[1.05, 1.25, 6.55], 0.55],
  babboard: [[1.05, 1.25, 6.55], 0.55],
  kesimpulanboard: [[1.05, 1.25, 6.55], 0.55],
};
export const TAKES: Take[] = [
  {name: 'hook', why: 'lihat pencapaian orang 5 menit, merasa tertinggal 5 tahun', keys: [
    K(R.hook, ['udinFinal', 'prop:hookboard'], 'MS', 14, 4, 42, {push: 1.08}),
    K(T('hook', 'tertinggal'), 'udinFinal', 'MCU', 8, 2, 40, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.05})]},
  {name: 'lihat', why: 'kabar pagi: beli rumah, naik jabatan, liburan; dompet Udin isi struk', keys: [
    K(R.lihat, ['udinFinal', 'prop:lihatboard'], 'MS', -14, 4, 42, {push: 1.06}),
    K(T('lihat', 'rumah.'), 'udinFinal', 'MCU', -6, 2, 40, {move: 'push', lead: 0.4, dur: 1.0, push: 1.04}),
    K(T('lihat', 'dompetnya'), ['udinFinal', 'prop:lihatboard'], 'MS', -12, 3, 42, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.04})]},
  {name: 'penggaris', why: 'otak memakai orang lain sebagai penggaris; panggung vs dapur', keys: [
    K(R.penggaris, ['udinFinal', 'prop:penggarisboard'], 'MS', 14, 4, 42, {push: 1.06}),
    K(T('penggaris', 'panggungnya,'), 'udinFinal', 'MCU', 8, 2, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.04}),
    K(T('penggaris', 'terbaik'), ['udinFinal', 'prop:penggarisboard'], 'MS', 12, 3, 42, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.05})]},
  {name: 'ikan', why: 'foto pencapaian hasil pilihan; ikan dinilai dari memanjat pohon', keys: [
    K(R.ikan, ['udinFinal', 'prop:ikanboard'], 'MS', -14, 4, 42, {push: 1.06}),
    K(T('ikan', 'ikan'), 'udinFinal', 'MCU', -8, 3, 42, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.05}),
    K(T('ikan', 'bingung.'), ['udinFinal', 'prop:ikanboard'], 'MS', -12, 3, 42, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.04})]},
  {name: 'bab', why: 'setiap orang punya bab hidup berbeda; bab 10 orang lain vs bab 3 kita', keys: [
    K(R.bab, ['udinFinal', 'prop:babboard'], 'MS', -14, 4, 42, {push: 1.05}),
    K(T('bab', 'empat'), 'udinFinal', 'MCU', -8, 3, 42, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.05}),
    K(T('bab', 'salah.'), ['udinFinal', 'prop:babboard'], 'MS', -12, 3, 42, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.04})]},
  {name: 'kesimpulan', why: 'bandingkan babmu sendiri, hari ini vs kemarin; kalahkan minder', keys: [
    K(R.kesimpulan, ['udinFinal', 'prop:kesimpulanboard'], 'MS', 12, 3, 42, {push: 1.03}),
    K(T('kesimpulan', 'kemarin.'), 'udinFinal', 'MCU', 8, 2, 40, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.03}),
    K(T('kesimpulan', 'minder'), ['udinFinal', 'prop:kesimpulanboard'], 'FS', 12, 4, 44, {move: 'pull', lead: 0.6, dur: 2.0, push: 1.01, creep: 1})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
