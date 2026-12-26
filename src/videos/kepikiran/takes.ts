// KEPIKIRAN camera: one take per beat, hard cuts between acts (dissolve into night/solution/ending via look.ts).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  hookboard: [[1.15, 1.55, 6.55], 0.55],
  loopboard: [[1.05, 1.25, 6.55], 0.55],
  alarmboard: [[-1.35, 1.5, 6.55], 0.55],
  solusiboard: [[1.05, 1.25, 6.55], 0.55],
  kesimpulanboard: [[1.05, 1.25, 6.55], 0.55],
  tidurboard: [[1.05, 1.25, 6.55], 0.55],
};
export const TAKES: Take[] = [
  {name: 'hook', why: 'tired Udin at midnight, one spicy comment vs ten praises', keys: [
    K(R.hook, ['udin', 'prop:hookboard'], 'MS', 14, 4, 42, {push: 1.08}),
    K(T('hook', 'semalaman,'), 'udin', 'MCU', 8, 2, 40, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.05})]},
  {name: 'posting', why: 'praise on the left, the spicy commenter on the right', keys: [
    K(R.posting, ['banker', 'udin', 'youngwoman'], 'FS', 16, 5, 44, {push: 1.05}),
    K(T('posting', "'Kerja"), ['udin', 'youngwoman'], 'MS', 10, 3, 42, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.05})]},
  {name: 'malam', why: 'the comment loops; he rehearses replies (sopan/pedas/pidato kemenangan), the commenter eats bakso', keys: [
    K(R.malam, ['udin', 'prop:loopboard'], 'MS', -14, 4, 42, {push: 1.06}),
    K(T('malam', 'membalas'), 'udin', 'MCU', -6, 2, 40, {move: 'push', lead: 0.4, dur: 1.0, push: 1.04}),
    K(T('malam', 'Versi'), ['udin', 'prop:loopboard'], 'MS', -12, 3, 42, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.04}),
    K(T('malam', 'ketiga'), ['udin', 'prop:loopboard'], 'MS', -12, 3, 42, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.05}),
    K(T('malam', 'bakso'), ['udin', 'prop:loopboard'], 'MS', -10, 3, 42, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.03})]},
  {name: 'otak', why: 'social-threat alarm: the group points, Udin cowers', keys: [
    K(R.otak, ['udin', 'banker', 'youngwoman'], 'FS', 14, 5, 44, {push: 1.05}),
    K(T('otak', 'ditolak'), ['udin', 'banker', 'youngwoman'], 'MS', 12, 4, 43, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.04}),
    K(T('otak', 'alarm,'), 'udin', 'MS', 8, 3, 42, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.05})]},
  {name: 'solusi', why: 'checklist before bed: write it, timebox it, they forget', keys: [
    K(R.solusi, ['udin', 'prop:solusiboard'], 'MS', -14, 4, 42, {push: 1.05}),
    K(T('solusi', 'kertas.'), 'udin', 'MCU', -8, 3, 42, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.05}),
    K(T('solusi', 'menit,'), ['udin', 'prop:solusiboard'], 'MS', -12, 3, 42, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.04}),
    K(T('solusi', 'lupa,'), ['udin', 'prop:solusiboard'], 'MS', -10, 3, 42, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.03})]},
  {name: 'tidur', why: 'conclusion board (data, bukan vonis), echo of the hook, then Udin sleeps calmly', keys: [
    K(R.tidur, ['udin', 'prop:kesimpulanboard'], 'MS', 12, 3, 42, {push: 1.03}),
    K(T('tidur', 'Ambil'), 'udin', 'MCU', 8, 2, 40, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.03}),
    K(T('tidur', 'jangan'), ['udin', 'prop:kesimpulanboard'], 'MS', 11, 3, 42, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.03}),
    K(T('tidur', 'Jadi,'), ['udin', 'prop:kesimpulanboard'], 'MS', 10, 3, 42, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.02}),
    K(T('tidur', 'Malam'), ['udin', 'prop:tidurboard'], 'FS', 12, 4, 44, {move: 'pull', lead: 0.6, dur: 2.0, push: 1.01, creep: 1})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
