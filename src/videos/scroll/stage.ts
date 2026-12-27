// SCROLL staging: Udin FINAL reference shape (big head, swept hair, round glasses, kaos hitam
// RUANG GELAP, phone in right hand, seed 7) on the village path at night.
// Lip-sync only on the quoted line "Satu video lagi" (skill rule).
import {TOTAL, shotAt, W, type V3} from '../../engine/core/clock';
import {PersonP, seq, sayRange} from '../../engine/chars/rig';
import {setLipLang} from '../../engine/chars/lipsync';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {WORDS_REAL} from './timeline';
setLipLang('id');
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
const SAY_SATU = {words: sayRange(WORDS_REAL, "'Satu", "lagi,'", {after: 9})};
const udin = (p: V3, extra: Partial<PersonP> = {}): PersonP =>
  ({who: 'udinFinal', p, seed: 7, prop: 'phone', propHand: 'R', sleeve: '#1d1b21', ...extra});
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  const clock = s.name === 'hook' ? 10 : s.name === 'tidur' ? 10.8 : 1;
  switch (s.name) {
    case 'hook':
      P.push(udin([-0.35, 0, 7.2], {...seq(lf, [[0, 'tired', 'tired'], [W('hook', 'sepuluh') + 8, 'think', 'worried'], [W('hook', 'satu') + 6, 'slump', 'sad']]),
        gaze: 'cam', sweat: true}));
      break;
    case 'scroll':
      P.push(udin([-0.35, 0, 7.2], {...seq(lf, [[0, 'tired', 'tired'], [W('scroll', 'berat,') + 6, 'slump', 'tired'],
        [W('scroll', 'geser') - 6, 'think', 'worried'], [W('scroll', "'Satu") - 4, 'present', 'neutral'],
        [W('scroll', 'katanya.') + 6, 'shrug', 'smirk'], [W('scroll', 'kerupuk:') + 4, 'point', 'grin'],
        [W('scroll', 'satu.') - 16, 'headShake', 'neutral']]),
        gaze: [1.05, 1.25, 6.55], sweat: true, say: SAY_SATU}));
      break;
    case 'hadiah':
      P.push(udin([-0.35, 0, 7.2], {...seq(lf, [[0, 'think', 'worried'], [W('hadiah', 'hadiah') - 6, 'present', 'neutral'],
        [W('hadiah', 'lucu,') + 4, 'nod', 'happy'], [W('hadiah', 'mengejutkan,') + 4, 'recoil', 'surprised'],
        [W('hadiah', 'biasa') + 4, 'shrug', 'neutral'], [W('hadiah', 'penasaran') - 6, 'think', 'worried'],
        [W('hadiah', 'lagi.') - 16, 'slump', 'tired']]),
        gaze: [1.05, 1.25, 6.55], sweat: true}));
      break;
    case 'cahaya':
      P.push(udin([-0.55, 0, 7.2], {...seq(lf, [[0, 'present', 'neutral'], [W('cahaya', 'siang.') - 14, 'shield', 'worried'],
        [W('cahaya', 'melek.') - 14, 'tired', 'tired'], [W('cahaya', 'ketinggalan.') - 10, 'think', 'worried'],
        [W('cahaya', 'penting,') + 4, 'point', 'annoyed'], [W('cahaya', 'sendiri.') - 18, 'slump', 'sad']]),
        gaze: [1.05, 1.25, 6.55], sweat: true}));
      break;
    case 'solusi':
      P.push(udin([-0.8, 0, 7.2], {...seq(lf, [[0, 'think', 'worried'], [W('solusi', 'jauhkan') - 6, 'present', 'neutral'],
        [W('solusi', 'kasur,') + 8, 'nod', 'happy'], [W('solusi', 'ganggu,') + 8, 'idle', 'calm'],
        [W('solusi', 'menenangkan.') - 20, 'proud', 'grin']]),
        gaze: [1.05, 1.25, 6.55]}));
      break;
    case 'tidur': {
      P.push(udin([-0.2, 0, 7.2], {...seq(lf, [[0, 'present', 'neutral'], [W('tidur', 'niat') + 4, 'headShake', 'neutral'],
        [W('tidur', 'mesin') - 6, 'point', 'stern'], [W('tidur', 'Menang') - 6, 'cross', 'stern'],
        [W('tidur', 'pemicunya.') - 14, 'nod', 'happy'], [W('tidur', 'Malam') + 6, 'tired', 'calm'],
        [s.len - 70, 'idle', 'closed']]),
        gaze: 'cam'}));
      break;
    }
  }
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock, nStoryCars: K.length};
}
