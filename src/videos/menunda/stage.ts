// MENUNDA staging: Udin (blue shirt, phone always in right hand, seed 7) on the downtown sidewalk.
// Identity timeline: frame = voice seconds * 30. Lip-sync only on quoted lines (skill rule).
// Versi panjang: sisipan kocak 'lima menit misterius' (scroll) + 'mi instan chef' (takut),
// beat 'kesimpulan' sebelum ending echo 'selesai'.
import {TOTAL, shotAt, W, type V3} from '../../engine/core/clock';
import {PersonP, seq, sayRange} from '../../engine/chars/rig';
import {setLipLang} from '../../engine/chars/lipsync';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {WORDS_REAL} from './timeline';
setLipLang('id');
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
const SAY_SEBENTAR = {words: sayRange(WORDS_REAL, "'Sebentar", "saja,'", {after: 6})};
const SAY_LIMA = {words: sayRange(WORDS_REAL, "'Lima", "lagi.'", {after: 8})};
const udin = (p: V3, extra: Partial<PersonP> = {}): PersonP =>
  ({who: 'udin', p, seed: 7, prop: 'phone', propHand: 'R', sleeve: '#1d1b21', ...extra});
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  K.push({p: [6.75, 0, 10.6], ry: Math.PI, col: '#2f4f6a'}, {p: [-6.75, 0, 10.6], ry: Math.PI, col: '#a8443a'});
  const clock = s.name === 'hook' ? 9 : s.name === 'scroll' ? 12 : s.name === 'otak' ? 13
    : s.name === 'takut' ? 14 : s.name === 'solusi' ? 15 : s.name === 'kesimpulan' ? 16.5 : 5.8;
  switch (s.name) {
    case 'hook':
      P.push(udin([-0.35, 0, 7.2], {...seq(lf, [[0, 'tired', 'tired'], [W('hook', 'ditunda'), 'slump', 'worried']]),
        gaze: 'cam', sweat: true}));
      break;
    case 'scroll':
      P.push(udin([-0.5, 0, 7.2], {...seq(lf, [[0, 'idle', 'happy'], [W('scroll', 'scroll') - 4, 'cheek', 'grin'],
        [W('scroll', 'misterius:') - 4, 'shrug', 'grin'],
        [W('scroll', 'sekali.') - 40, 'slump', 'tired']]),
        gaze: [-0.1, 0.7, 7.0],
        say: lf < W('scroll', "'Lima") ? SAY_SEBENTAR : SAY_LIMA, sweat: true}));
      break;
    case 'otak':
      P.push(udin([-0.85, 0, 7.2], {...seq(lf, [[0, 'shrug', 'worried'], [W('otak', 'nyaman') - 4, 'cheek', 'grin'],
        [W('otak', 'berat') - 4, 'slump', 'tired']]),
        gaze: [1.05, 1.25, 6.55], sweat: true}));
      break;
    case 'takut':
      P.push(udin([-0.85, 0, 7.2], {...seq(lf, [[0, 'think', 'worried'], [W('takut', 'sempurna.') - 4, 'facepalm', 'sad'],
        [W('takut', 'biasa') - 4, 'idle', 'worried'],
        [W('takut', 'chef') - 4, 'shrug', 'grin'],
        [W('takut', 'lembek,') - 4, 'slump', 'tired']]),
        gaze: [1.05, 1.25, 6.55], sweat: true}));
      break;
    case 'solusi':
      P.push(udin([-0.85, 0, 7.2], {...seq(lf, [[0, 'present', 'neutral'], [W('solusi', 'langkah') - 4, 'point', 'happy'],
        [W('solusi', 'kalimat,') - 4, 'nod', 'grin']]),
        gaze: [1.05, 1.25, 6.55]}));
      break;
    case 'kesimpulan':
      P.push(udin([-0.85, 0, 7.2], {...seq(lf, [[0, 'present', 'happy'], [W('kesimpulan', 'Kecilkan') - 4, 'point', 'happy'],
        [W('kesimpulan', 'rayakan') - 4, 'nod', 'grin']]),
        gaze: [1.05, 1.25, 6.55]}));
      break;
    case 'selesai': {
      P.push(udin([-0.2, 0, 7.2], {...seq(lf, [[0, 'idle', 'happy'], [W('selesai', 'Jadi') - 4, 'walk', 'happy'],
        [s.len - 55, 'proud', 'grin']]),
        gaze: 'cam'}));
      break;
    }
  }
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock, nStoryCars: K.length};
}
