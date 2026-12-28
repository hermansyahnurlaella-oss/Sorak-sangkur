// BANDING staging: Udin FINAL reference shape (big head, swept hair, round glasses, kaos hitam
// RUANG GELAP, phone in right hand, seed 7) on the village path in daylight/golden.
// Lip-sync only on the quoted line "Aku ini lagi ngapain sih?" (skill rule).
import {TOTAL, shotAt, W, type V3} from '../../engine/core/clock';
import {PersonP, seq, sayRange} from '../../engine/chars/rig';
import {setLipLang} from '../../engine/chars/lipsync';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {WORDS_REAL} from './timeline';
setLipLang('id');
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
const SAY_AKU = {words: sayRange(WORDS_REAL, "'Aku", "sih?'", {after: 9})};
const udin = (p: V3, extra: Partial<PersonP> = {}): PersonP =>
  ({who: 'udinFinal', p, seed: 7, prop: 'phone', propHand: 'R', sleeve: '#1d1b21', ...extra});
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  const clock = 8;
  switch (s.name) {
    case 'hook':
      P.push(udin([-0.35, 0, 7.2], {...seq(lf, [[0, 'think', 'worried'], [W('hook', 'tertinggal') + 6, 'slump', 'sad'],
        [W('hook', 'tahun?') - 10, 'headShake', 'sad']]),
        gaze: 'cam', sweat: true}));
      break;
    case 'lihat':
      P.push(udin([-0.35, 0, 7.2], {...seq(lf, [[0, 'idle', 'calm'], [W('lihat', 'rumah.') - 14, 'recoil', 'surprised'],
        [W('lihat', 'jabatan,') + 4, 'think', 'worried'], [W('lihat', 'dompetnya') + 4, 'slump', 'sad'],
        [W('lihat', "'Aku") - 4, 'present', 'neutral'], [W('lihat', 'pelan.') - 16, 'shrug', 'sad']]),
        gaze: [1.05, 1.25, 6.55], sweat: true, say: SAY_AKU}));
      break;
    case 'penggaris':
      P.push(udin([-0.35, 0, 7.2], {...seq(lf, [[0, 'think', 'worried'], [W('penggaris', 'penggaris.') - 14, 'present', 'neutral'],
        [W('penggaris', 'panggungnya,') + 4, 'point', 'annoyed'], [W('penggaris', 'terburuk') + 4, 'slump', 'sad'],
        [W('penggaris', 'terbaik') + 4, 'shrug', 'neutral']]),
        gaze: [1.05, 1.25, 6.55], sweat: true}));
      break;
    case 'ikan':
      P.push(udin([-0.55, 0, 7.2], {...seq(lf, [[0, 'present', 'neutral'], [W('ikan', 'utangnya,') + 4, 'headShake', 'neutral'],
        [W('ikan', 'ikan') + 4, 'point', 'grin'], [W('ikan', 'bingung.') - 18, 'shrug', 'smirk']]),
        gaze: [1.05, 1.25, 6.55]}));
      break;
    case 'bab':
      P.push(udin([-0.8, 0, 7.2], {...seq(lf, [[0, 'present', 'neutral'], [W('bab', 'berbeda.') - 14, 'nod', 'happy'],
        [W('bab', 'empat') + 4, 'idle', 'calm'], [W('bab', 'salah.') - 18, 'headShake', 'neutral']]),
        gaze: [1.05, 1.25, 6.55]}));
      break;
    case 'kesimpulan': {
      P.push(udin([-0.2, 0, 7.2], {...seq(lf, [[0, 'present', 'neutral'], [W('kesimpulan', 'babmu') + 4, 'point', 'stern'],
        [W('kesimpulan', 'kemarin.') - 14, 'nod', 'happy'], [W('kesimpulan', 'cukup.') - 14, 'proud', 'grin'],
        [W('kesimpulan', 'minder') - 6, 'cross', 'stern'], [s.len - 70, 'idle', 'calm']]),
        gaze: 'cam'}));
      break;
    }
  }
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock, nStoryCars: K.length};
}
