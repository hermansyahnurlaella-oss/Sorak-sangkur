// UDIN staging: Udin (blue shirt, phone always in right hand, seed 7) on the downtown sidewalk.
// Identity timeline: frame = voice seconds * 30. Lip-sync only on quoted lines (skill rule).
import {TOTAL, shotAt, W, type V3} from '../../engine/core/clock';
import {PersonP, seq, sayRange} from '../../engine/chars/rig';
import {setLipLang} from '../../engine/chars/lipsync';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {WORDS_REAL} from './timeline';
setLipLang('id');
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
const SAY_SIAP = {words: sayRange(WORDS_REAL, "'Siap,", "Pak.'", {after: 7})};
const SAY_TOLONG = {words: sayRange(WORDS_REAL, "'Tolong,", "lagi.'", {after: 9})};
const SAY_CEK = {words: sayRange(WORDS_REAL, "'Saya", "ya.'", {after: 38})};
const udin = (p: V3, extra: Partial<PersonP> = {}): PersonP =>
  ({who: 'udin', p, seed: 7, prop: 'phone', propHand: 'R', sleeve: '#2f6fd0', ...extra});
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  K.push({p: [6.75, 0, 10.6], ry: Math.PI, col: '#2f4f6a'}, {p: [-6.75, 0, 10.6], ry: Math.PI, col: '#a8443a'});
  const clock = s.name === 'hook' ? 12 : s.name === 'pulang' ? 5.8 : 9 + f / 30 / 240;
  switch (s.name) {
    case 'hook':
      P.push(udin([-0.35, 0, 7.2], {...seq(lf, [[0, 'tired', 'tired'], [70, 'slump', 'worried']]), gaze: 'cam', sweat: true}));
      break;
    case 'kantor':
      P.push(udin([-0.8, 0, 7.2], {...seq(lf, [[0, 'idle', 'worried'], [W('kantor', 'remuk.') + 12, 'shrug', 'fake'], [W('kantor', "'Siap,") - 4, 'nod', 'fake'], [W('kantor', "'Tolong,") - 4, 'slump', 'tired']]),
        gaze: [0.8, 1.2, 7.35], say: lf < W('kantor', "'Tolong,") ? SAY_SIAP : SAY_TOLONG, sweat: true}));
      P.push({who: 'banker', p: [0.8, 0, 7.35], seed: 3, prop: 'papers', propHand: 'R',
        ...seq(lf, [[0, 'present', 'smug'], [W('kantor', 'lembur,') + 8, 'point', 'proud'], [W('kantor', "'Siap,") + 14, 'idle', 'happy']]), gaze: [-0.8, 1.2, 7.2]});
      break;
    case 'teman':
      P.push(udin([-0.75, 0, 7.2], {...seq(lf, [[0, 'cheek', 'fake'], [W('teman', 'iya.') + 10, 'slump', 'tired'], [W('teman', 'egois.') - 30, 'shrug', 'worried']]),
        gaze: [0.85, 1.2, 7.4], sweat: true}));
      P.push({who: 'youngwoman', p: [0.85, 0, 7.4], seed: 5, prop: 'phone', propHand: 'R',
        ...seq(lf, [[0, 'wave', 'happy'], [40, 'present', 'happy'], [W('teman', 'iya.') + 8, 'cheer', 'grin']]), gaze: [-0.75, 1.2, 7.2]});
      break;
    case 'kecil':
      P.push({who: 'kid', p: [-0.55, 0, 7.2], seed: 7, ...seq(lf, [[0, 'idle', 'happy'], [W('kecil', 'menurut,') - 10, 'bounce', 'grin'], [W('kecil', 'berbahaya.') - 20, 'idle', 'worried']]), gaze: [0.75, 1.2, 7.35]});
      P.push({who: 'teacher', p: [0.75, 0, 7.35], seed: 4, ...seq(lf, [[0, 'present', 'proud'], [W('kecil', 'menurut,') - 6, 'clap', 'happy'], [W('kecil', 'aman') + 10, 'idle', 'happy']]), gaze: [-0.55, 0.9, 7.2]});
      P.push(udin([-1.55, 0, 7.45], {act: 'think', expr: 'worried', gaze: [-0.55, 0.9, 7.2]}));
      break;
    case 'kalender':
      P.push(udin([-0.85, 0, 7.2], {...seq(lf, [[0, 'slump', 'tired'], [W('kalender', 'sendiri,') + 10, 'facepalm', 'sad'], [W('kalender', 'kita.') - 40, 'idle', 'worried']]),
        gaze: [1.05, 1.25, 6.55], sweat: true}));
      break;
    case 'pulang': {
      const u = Math.min(1, lf / Math.max(1, s.len - 60));
      const x = -1.25 + 2.0 * (u * u * (3 - 2 * u));
      P.push(udin([x, 0, 7.2], {...seq(lf, [[0, 'idle', 'worried'], [W('pulang', 'jawab.') + 6, 'present', 'neutral'], [W('pulang', "'Saya") - 4, 'nod', 'happy'], [W('pulang', 'jahat.') + 10, 'walk', 'happy'], [s.len - 55, 'proud', 'grin']]),
        gaze: 'cam', say: SAY_CEK}));
      break;
    }
  }
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock, nStoryCars: K.length};
}
