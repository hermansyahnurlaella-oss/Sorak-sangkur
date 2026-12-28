// PIKIRAN-RAMAI staging: Udin FINAL reference shape (big head, swept hair, round glasses,
// kaos hitam RUANG GELAP, phone in right hand, seed 7) on the village path at night.
// Lip-sync only on the quoted line "Besok saja," (skill rule).
import {TOTAL, shotAt, W, type V3} from '../../engine/core/clock';
import {PersonP, seq, sayRange} from '../../engine/chars/rig';
import {setLipLang} from '../../engine/chars/lipsync';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {WORDS_REAL} from './timeline';
setLipLang('id');
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
const SAY_BESOK = {words: sayRange(WORDS_REAL, "'Besok", "saja,'", {after: 9})};
const udin = (p: V3, extra: Partial<PersonP> = {}): PersonP =>
  ({who: 'udinFinal', p, seed: 7, prop: 'phone', propHand: 'R', sleeve: '#1d1b21', ...extra});
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  const clock = s.name === 'hook' ? 10 : s.name === 'waspada' ? 2 : s.name === 'tidur' ? 10.8 : 1;
  switch (s.name) {
    case 'hook':
      P.push(udin([-0.35, 0, 7.2], {...seq(lf, [[0, 'tired', 'tired'], [W('hook', 'malam') + 6, 'think', 'worried'],
        [W('hook', 'merem,') + 4, 'recoil', 'surprised'], [W('hook', 'rapat') - 4, 'point', 'annoyed']]),
        gaze: 'cam', sweat: true}));
      break;
    case 'antre':
      P.push(udin([-0.35, 0, 7.2], {...seq(lf, [[0, 'point', 'annoyed'], [W('antre', 'Chat') + 4, 'shrug', 'smirk'],
        [W('antre', 'Bahkan') + 4, 'recoil', 'surprised'], [W('antre', "'Besok") - 4, 'present', 'neutral'],
        [W('antre', 'Otaknya') + 4, 'headShake', 'annoyed'], [W('antre', "rapatnya.'") - 10, 'slump', 'tired']]),
        gaze: [1.05, 1.25, 6.55], sweat: true, say: SAY_BESOK}));
      break;
    case 'sepi':
      P.push(udin([-0.55, 0, 7.2], {...seq(lf, [[0, 'think', 'worried'], [W('sepi', 'Siang') + 4, 'present', 'neutral'],
        [W('sepi', 'notifikasi.') - 14, 'shield', 'worried'], [W('sepi', 'disimpan') + 4, 'shrug', 'neutral'],
        [W('sepi', 'sepi,') + 4, 'idle', 'calm'], [W('sepi', 'membuka') - 6, 'recoil', 'surprised']]),
        gaze: [1.05, 1.25, 6.55], sweat: true}));
      break;
    case 'waspada':
      P.push(udin([-0.35, 0, 7.2], {...seq(lf, [[0, 'think', 'worried'], [W('waspada', 'ancaman,') - 6, 'recoil', 'surprised'],
        [W('waspada', 'diputar') + 4, 'headShake', 'neutral'], [W('waspada', 'dua') + 4, 'point', 'stern'],
        [W('waspada', 'gunung.') - 16, 'slump', 'sad']]),
        gaze: [1.05, 1.25, 6.55], sweat: true}));
      break;
    case 'solusi':
      P.push(udin([-0.8, 0, 7.2], {...seq(lf, [[0, 'think', 'worried'], [W('solusi', 'tulis') - 4, 'present', 'neutral'],
        [W('solusi', 'kertas.') - 8, 'nod', 'happy'], [W('solusi', 'dititipkan,') + 4, 'idle', 'calm'],
        [W('solusi', 'datang') + 4, 'headShake', 'neutral'], [W('solusi', 'dicatat,') + 4, 'proud', 'grin']]),
        gaze: [1.05, 1.25, 6.55]}));
      break;
    case 'tidur': {
      P.push(udin([-0.2, 0, 7.2], {...seq(lf, [[0, 'present', 'neutral'], [W('tidur', 'lemah.') - 12, 'headShake', 'neutral'],
        [W('tidur', 'memproses') + 4, 'point', 'neutral'], [W('tidur', 'Titipkan') - 6, 'nod', 'happy'],
        [W('tidur', 'malam') + 6, 'tired', 'calm'], [s.len - 70, 'idle', 'closed']]),
        gaze: 'cam'}));
      break;
    }
  }
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock, nStoryCars: K.length};
}
