// MENUNDA camera: one take per beat, hard cuts between acts (dissolve into ending via look.ts).
// Versi panjang: key ekstra di beat kocak 'misterius' (scroll) & 'chef' (takut), take 'kesimpulan'.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  taskboard: [[1.15, 1.55, 6.55], 0.5],
  scrollboard: [[1.05, 1.25, 6.55], 0.55],
  misteriusboard: [[1.05, 1.25, 6.55], 0.55],
  nyamanboard: [[1.05, 1.25, 6.55], 0.55],
  sempurnaboard: [[1.05, 1.25, 6.55], 0.55],
  miboard: [[1.05, 1.25, 6.55], 0.55],
  checklist: [[1.05, 1.25, 6.55], 0.55],
  kesimpulanboard: [[1.05, 1.25, 6.55], 0.55],
};
export const TAKES: Take[] = [
  {name: 'hook', why: 'tired Udin next to the 10-minute task board, push in', keys: [
    K(R.hook, ['udin', 'prop:taskboard'], 'MS', 14, 4, 42, {push: 1.08}),
    K(T('hook', 'ditunda'), 'udin', 'MCU', 8, 2, 40, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.05})]},
  {name: 'scroll', why: 'Udin scrolls his phone; five minutes mysteriously becomes two hours', keys: [
    K(R.scroll, ['udin', 'prop:scrollboard'], 'MS', -14, 4, 42, {push: 1.05}),
    K(T('scroll', "'Sebentar"), 'udin', 'MCU', -6, 2, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.05}),
    K(T('scroll', 'misterius:'), ['udin', 'prop:misteriusboard'], 'MS', -14, 4, 42, {move: 'arc', lead: 0.4, dur: 1.0, push: 1.04}),
    K(T('scroll', 'sekali.'), 'udin', 'MS', -10, 3, 42, {move: 'pull', lead: 0.4, dur: 1.0, push: 1.02})]},
  {name: 'otak', why: 'brain picks comfort now over relief later', keys: [
    K(R.otak, ['udin', 'prop:nyamanboard'], 'MS', 14, 4, 42, {push: 1.05}),
    K(T('otak', 'berat'), 'udin', 'MCU', 6, 2, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.04})]},
  {name: 'takut', why: 'fear the result will not be perfect; instant-noodle chef gag', keys: [
    K(R.takut, ['udin', 'prop:sempurnaboard'], 'MS', -14, 4, 42, {push: 1.06}),
    K(T('takut', 'biasa'), 'udin', 'MCU', -6, 2, 40, {move: 'push', lead: 0.4, dur: 1.0, push: 1.04}),
    K(T('takut', 'Ibarat'), ['udin', 'prop:miboard'], 'MS', -14, 4, 42, {move: 'arc', lead: 0.4, dur: 1.0, push: 1.04})]},
  {name: 'solusi', why: 'split the task into 2-minute steps', keys: [
    K(R.solusi, ['udin', 'prop:checklist'], 'MS', 14, 4, 42, {push: 1.05}),
    K(T('solusi', 'kalimat,'), 'udin', 'MCU', 6, 2, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.04})]},
  {name: 'kesimpulan', why: 'conclusion board: not lazy, shrink the first step, celebrate starting', keys: [
    K(R.kesimpulan, ['udin', 'prop:kesimpulanboard'], 'MS', -14, 4, 42, {push: 1.05}),
    K(T('kesimpulan', 'rayakan'), 'udin', 'MCU', -6, 2, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.04})]},
  {name: 'selesai', why: 'sunset walk, echo of the hook', keys: [
    K(R.selesai, 'udin', 'MS', 12, 3, 42, {push: 1.02, creep: 1}),
    K(T('selesai', 'Jadi'), 'udin', 'FS', 12, 4, 44, {move: 'pull', lead: 0.6, dur: 2.0, push: 1.01, creep: 1})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
