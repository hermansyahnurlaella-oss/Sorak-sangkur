// GAGAL staging: Udin FINAL (big head, swept hair, round glasses, kaos hitam RUANG GELAP,
// phone in right hand, seed 7) on the village path, daytime pedesaan.
// Lip-sync only on the quoted line "Nanti kalau gagal bagaimana?" (skill rule).
import {TOTAL, shotAt, W, type V3} from '../../engine/core/clock';
import {PersonP, seq, sayRange} from '../../engine/chars/rig';
import {setLipLang} from '../../engine/chars/lipsync';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {WORDS_REAL} from './timeline';
setLipLang('id');
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
const SAY_NANTI = {words: sayRange(WORDS_REAL, "'Nanti", "bagaimana?'", {after: 26})};
const udin = (p: V3, extra: Partial<PersonP> = {}): PersonP =>
  ({who: 'udinFinal', p, seed: 7, prop: 'phone', propHand: 'R', sleeve: '#1d1b21', ...extra});
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  const clock = 10;
  switch (s.name) {
    case 'hook':
      P.push(udin([-0.35, 0, 7.2], {...seq(lf, [[0, 'think', 'worried'], [W('hook', 'gagal,') + 4, 'slump', 'sad']]),
        gaze: 'cam', sweat: true}));
      break;
    case 'penonton':
      P.push(udin([-0.35, 0, 7.2], {...seq(lf, [[0, 'present', 'neutral'], [W('penonton', 'posting') - 6, 'think', 'worried'],
        [W('penonton', 'tertawa.') - 10, 'shield', 'sad'], [W('penonton', 'cabai,') + 4, 'shrug', 'smirk']]),
        gaze: [1.05, 1.25, 6.55], sweat: true}));
      break;
    case 'malu':
      P.push(udin([-0.35, 0, 7.2], {...seq(lf, [[0, 'think', 'worried'], [W('malu', 'gagal?') + 4, 'present', 'neutral'],
        [W('malu', 'bahaya.') - 10, 'recoil', 'surprised'], [W('malu', 'toa') - 6, 'shield', 'worried'],
        [W('malu', 'pencet.') - 16, 'headShake', 'smirk']]),
        gaze: [1.05, 1.25, 6.55], sweat: true}));
      break;
    case 'data':
      P.push(udin([-0.35, 0, 7.2], {...seq(lf, [[0, 'think', 'worried'], [W('data', 'Udin.') + 6, 'headShake', 'neutral'],
        [W('data', 'dahi.') - 8, 'point', 'annoyed'], [W('data', 'data:') - 6, 'present', 'happy'],
        [W('data', 'lain.') - 16, 'nod', 'grin']]),
        gaze: [1.05, 1.25, 6.55], sweat: true, say: SAY_NANTI}));
      break;
    case 'sibuk':
      P.push(udin([-0.55, 0, 7.2], {...seq(lf, [[0, 'present', 'neutral'], [W('sibuk', 'jarang') + 4, 'shrug', 'neutral'],
        [W('sibuk', 'cicilan,') - 6, 'point', 'smirk'], [W('sibuk', 'bertahun-tahun,') - 10, 'think', 'worried'],
        [W('sibuk', 'depan.') - 20, 'nod', 'happy']]),
        gaze: [1.05, 1.25, 6.55]}));
      break;
    case 'coba': {
      P.push(udin([-0.2, 0, 7.2], {...seq(lf, [[0, 'present', 'neutral'], [W('coba', 'kecilkan') - 6, 'point', 'happy'],
        [W('coba', 'sempurna,') + 4, 'headShake', 'neutral'], [W('coba', 'Kesimpulannya,') - 6, 'present', 'neutral'],
        [W('coba', 'Jadi') - 6, 'nod', 'happy'], [W('coba', 'pelajaran.') - 10, 'shrug', 'smirk'],
        [W('coba', 'bukti.') - 10, 'proud', 'grin'], [s.len - 70, 'idle', 'calm']]),
        gaze: 'cam'}));
      break;
    }
  }
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock, nStoryCars: K.length};
}
