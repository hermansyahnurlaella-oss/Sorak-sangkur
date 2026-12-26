// MAAF camera: one take per beat, hard cuts between acts (dissolve into kuat/lega via look.ts;
// kesimpulan is a new beat between kuat and lega — plain cut, golden mood carries over).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  maafboard: [[1.05, 1.35, 6.55], 0.55],
  egoboard: [[1.05, 1.35, 6.55], 0.55],
  sepuluhboard: [[1.05, 1.35, 6.55], 0.55],
  kuatboard: [[1.05, 1.35, 6.55], 0.55],
  kesimpulanboard: [[1.05, 1.35, 6.55], 0.55],
};
export const TAKES: Take[] = [
  {name: 'hook', why: 'Udin under the heavy MAAF board, push in', keys: [
    K(R.hook, ['udin', 'prop:maafboard'], 'MS', 14, 4, 42, {push: 1.08}),
    K(T('hook', 'berat'), 'udin', 'MCU', 8, 2, 40, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.05})]},
  {name: 'salah', why: 'friend waits, Udin forgot the file', keys: [
    K(R.salah, ['udin', 'youngwoman'], 'FS', 16, 5, 44, {push: 1.05}),
    K(T('salah', 'alasan.'), 'udin', 'MS', 10, 3, 42, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.05})]},
  {name: 'alasan', why: 'Udin makes excuses incl. the kucing tetangga gag, then the word sticks', keys: [
    K(R.alasan, ['udin', 'youngwoman'], 'FS', -16, 5, 44, {push: 1.05}),
    K(T('alasan', "'Kucing"), ['udin', 'youngwoman'], 'MS', -12, 3, 42, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.05}),
    K(T('alasan', 'sederhana:'), 'udin', 'MS', -8, 3, 42, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.05}),
    K(T('alasan', 'tertahan'), 'udin', 'MCU', -4, 2, 40, {move: 'push', lead: 0.3, dur: 0.8, push: 1.04})]},
  {name: 'ego', why: 'ego feels threatened, fear of looking weak', keys: [
    K(R.ego, ['udin', 'prop:egoboard'], 'MS', 14, 4, 42, {push: 1.05}),
    K(T('ego', 'lemah'), 'udin', 'MS', 8, 3, 42, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.05}),
    K(T('ego', 'korbannya.'), 'udin', 'MCU', 4, 2, 40, {move: 'push', lead: 0.4, dur: 0.9, push: 1.04})]},
  {name: 'kuat', why: 'sepuluh alasan vs satu kata maaf, then apologising is strength', keys: [
    K(R.kuat, ['udin', 'prop:sepuluhboard'], 'MS', -14, 4, 42, {push: 1.06}),
    K(T('kuat', 'khusus.'), 'udin', 'MS', -9, 3, 42, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.05}),
    K(T('kuat', 'kuat:'), ['udin', 'prop:kuatboard'], 'MS', -14, 4, 42, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.05})]},
  {name: 'kesimpulan', why: 'kesimpulan: minta maaf tidak menghapus harga diri, Udin breathes', keys: [
    K(R.kesimpulan, ['udin', 'prop:kesimpulanboard'], 'MS', 14, 4, 42, {push: 1.06}),
    K(T('kesimpulan', 'lagi.'), 'udin', 'MS', 8, 3, 42, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.05}),
    K(T('kesimpulan', 'napas.'), 'udin', 'MCU', 5, 2, 40, {move: 'push', lead: 0.4, dur: 1.0, push: 1.04})]},
  {name: 'lega', why: 'Udin says sorry, friend smiles, golden ending echo', keys: [
    K(R.lega, ['udin', 'youngwoman'], 'FS', 14, 5, 44, {push: 1.03, creep: 1}),
    K(T('lega', 'ringan.'), ['udin', 'youngwoman'], 'MS', 10, 3, 42, {move: 'arc', lead: 0.4, dur: 1.0, push: 1.02, creep: 1}),
    K(T('lega', 'sendiri.'), ['udin', 'youngwoman'], 'FS', 12, 4, 44, {move: 'pull', lead: 0.6, dur: 1.6, push: 1.01, creep: 1})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
