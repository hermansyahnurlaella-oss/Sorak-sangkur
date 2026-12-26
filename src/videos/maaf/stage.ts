// MAAF staging: Udin (blue shirt, phone always in right hand, seed 7) + youngwoman as his friend,
// on the downtown sidewalk. Identity timeline: frame = voice seconds * 30.
// Lip-sync only on quoted lines actually spoken aloud (the inner 'Maaf, ini salahku.' stays unspoken).
// Extended cut: kucing tetangga gag in alasan, sepuluh alasan vs satu kata maaf in kuat,
// kesimpulan beat (own shot) before the lega ending echo.
import {TOTAL, shotAt, W, type V3} from '../../engine/core/clock';
import {PersonP, seq, sayRange} from '../../engine/chars/rig';
import {setLipLang} from '../../engine/chars/lipsync';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {WORDS_REAL} from './timeline';
setLipLang('id');
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
const SAY_LEMOT = {words: sayRange(WORDS_REAL, "'Koneksi", "lemot,'", {after: 11})};
const SAY_LAGIPULA = {words: sayRange(WORDS_REAL, "'Lagipula", "membalas.'", {after: 13})};
const SAY_KUCING = {words: sayRange(WORDS_REAL, "'Kucing", "buyar.'", {after: 15})};
const SAY_MAAF = {words: sayRange(WORDS_REAL, "'Maaf", "salah.'", {after: 63})};
const udin = (p: V3, extra: Partial<PersonP> = {}): PersonP =>
  ({who: 'udin', p, seed: 7, prop: 'phone', propHand: 'R', sleeve: '#1d1b21', ...extra});
const teman = (p: V3, extra: Partial<PersonP> = {}): PersonP =>
  ({who: 'youngwoman', p, seed: 5, prop: 'phone', propHand: 'R', ...extra});
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  K.push({p: [6.75, 0, 10.6], ry: Math.PI, col: '#2f4f6a'}, {p: [-6.75, 0, 10.6], ry: Math.PI, col: '#a8443a'});
  const clock = s.name === 'lega' ? 5.8 : 9 + f / 30 / 240;
  switch (s.name) {
    case 'hook':
      P.push(udin([-0.5, 0, 7.2], {...seq(lf, [[0, 'tired', 'tired'], [W('hook', 'berat'), 'slump', 'worried']]), gaze: 'cam', sweat: true}));
      break;
    case 'salah':
      P.push(udin([-0.8, 0, 7.2], {...seq(lf, [[0, 'idle', 'worried'], [W('salah', 'lupa'), 'scratch', 'sheepish'], [W('salah', 'alasan.'), 'shrug', 'fake']]),
        gaze: [0.85, 1.2, 7.4], sweat: true}));
      P.push(teman([0.85, 0, 7.4], {...seq(lf, [[0, 'cross', 'annoyed'], [W('salah', 'menunggu,'), 'point', 'annoyed']]), gaze: [-0.8, 1.2, 7.2]}));
      break;
    case 'alasan': {
      // three spoken excuses; the kucing tetangga one gets a sideways glance at the imaginary cat
      const kucing = lf >= W('alasan', "'Kucing") && lf < W('alasan', 'kreatif,');
      P.push(udin([-0.8, 0, 7.2], {...seq(lf, [[0, 'point', 'fake'], [W('alasan', "'Lagipula"), 'shrug', 'fake'],
        [W('alasan', "'Kucing"), 'point', 'fake'], [W('alasan', 'kreatif,'), 'shrug', 'sheepish'],
        [W('alasan', 'tertahan'), 'slump', 'sad']]),
        gaze: kucing ? [2.4, 0.55, 7.8] : [0.85, 1.2, 7.4],
        say: lf < W('alasan', "'Lagipula") ? SAY_LEMOT : lf < W('alasan', "'Kucing") ? SAY_LAGIPULA : SAY_KUCING, sweat: true}));
      P.push(teman([0.85, 0, 7.4], {...seq(lf, [[0, 'cross', 'annoyed'], [W('alasan', "'Kucing"), 'idle', 'unimpressed'],
        [W('alasan', 'sederhana:'), 'cross', 'unimpressed']]), gaze: [-0.8, 1.2, 7.2]}));
      break;
    }
    case 'ego':
      P.push(udin([-0.7, 0, 7.2], {...seq(lf, [[0, 'shield', 'worried'], [W('ego', 'buruk,'), 'cower', 'worried'],
        [W('ego', 'lemah'), 'shrug', 'sheepish'], [W('ego', 'korbannya.') - 24, 'facepalm', 'sad']]),
        gaze: [1.05, 1.35, 6.55], sweat: true}));
      break;
    case 'kuat':
      // lucunya: sepuluh alasan vs satu kata maaf (sepuluhboard), then maaf = tanda kuat (kuatboard)
      P.push(udin([-0.7, 0, 7.2], {...seq(lf, [[0, 'present', 'neutral'], [W('kuat', 'sepuluh'), 'shrug', 'grin'],
        [W('kuat', 'khusus.'), 'present', 'grin'], [W('kuat', 'kuat:'), 'proud', 'grin'],
        [W('kuat', 'keadaan.'), 'nod', 'calm']]),
        gaze: 'cam'}));
      break;
    case 'kesimpulan':
      // kesimpulan beat before lega: harga diri tetap aman, lalu Udin menarik napas
      P.push(udin([-0.7, 0, 7.2], {...seq(lf, [[0, 'present', 'neutral'], [W('kesimpulan', 'diri.'), 'proud', 'grin'],
        [W('kesimpulan', 'lagi.'), 'nod', 'calm'], [W('kesimpulan', 'napas.'), 'nod', 'calm']]),
        gaze: 'cam'}));
      break;
    case 'lega': {
      P.push(udin([-0.75, 0, 7.2], {...seq(lf, [[0, 'bow', 'sheepish'], [W('lega', 'ringan.'), 'proud', 'grin'], [W('lega', 'menang'), 'cheer', 'grin']]),
        gaze: [0.85, 1.2, 7.4], say: SAY_MAAF}));
      P.push(teman([0.85, 0, 7.4], {...seq(lf, [[0, 'idle', 'neutral'], [W('lega', 'tersenyum,'), 'wave', 'happy'], [W('lega', 'menang'), 'cheer', 'grin']]),
        gaze: [-0.75, 1.2, 7.2]}));
      break;
    }
  }
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock, nStoryCars: K.length};
}
