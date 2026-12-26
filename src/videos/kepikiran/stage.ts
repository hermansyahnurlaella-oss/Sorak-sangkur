// KEPIKIRAN staging: Udin (blue shirt, phone always in right hand, seed 7) on the downtown sidewalk.
// Identity timeline: frame = voice seconds * 30. Lip-sync only on the quoted comment (skill rule).
import {TOTAL, shotAt, W, type V3} from '../../engine/core/clock';
import {PersonP, seq, sayRange} from '../../engine/chars/rig';
import {setLipLang} from '../../engine/chars/lipsync';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {WORDS_REAL} from './timeline';
setLipLang('id');
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
const SAY_PEDAS = {words: sayRange(WORDS_REAL, "'Kerja", "bangga?'", {after: 9})};
const udin = (p: V3, extra: Partial<PersonP> = {}): PersonP =>
  ({who: 'udin', p, seed: 7, prop: 'phone', propHand: 'R', sleeve: '#1d1b21', ...extra});
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  K.push({p: [6.75, 0, 10.6], ry: Math.PI, col: '#2f4f6a'}, {p: [-6.75, 0, 10.6], ry: Math.PI, col: '#a8443a'});
  const clock = s.name === 'hook' || s.name === 'malam' ? 12 : s.name === 'tidur' ? 12.8 : s.name === 'solusi' ? 9.5 : 12;
  switch (s.name) {
    case 'hook':
      P.push(udin([-0.35, 0, 7.2], {...seq(lf, [[0, 'tired', 'tired'], [W('hook', 'semalaman,') + 8, 'slump', 'worried'], [W('hook', 'lupa?') - 18, 'think', 'worried']]), gaze: 'cam', sweat: true}));
      break;
    case 'posting':
      P.push({who: 'banker', p: [-1.45, 0, 7.45], seed: 3,
        ...seq(lf, [[0, 'clap', 'happy'], [W('posting', 'Sepuluh') + 6, 'cheer', 'grin'], [W('posting', "'Kerja") - 6, 'idle', 'neutral']]), gaze: [-0.15, 1.2, 7.2]});
      P.push(udin([-0.15, 0, 7.2], {...seq(lf, [[0, 'present', 'happy'], [W('posting', 'Sepuluh') + 8, 'proud', 'grin'], [W('posting', "'Kerja") - 4, 'recoil', 'surprised'], [W('posting', "bangga?'") - 10, 'slump', 'sad']]),
        gaze: [0.95, 1.2, 7.35], sweat: true}));
      P.push({who: 'youngwoman', p: [0.95, 0, 7.35], seed: 5, prop: 'phone', propHand: 'R',
        ...seq(lf, [[0, 'wave', 'happy'], [W('posting', 'komentar') - 8, 'present', 'smirk'], [W('posting', "'Kerja") - 4, 'point', 'smug']]),
        gaze: [-0.15, 1.2, 7.2], say: SAY_PEDAS});
      break;
    case 'malam':
      // loop -> membalas di kepala: versi sopan (nod) -> versi pedas (point) -> pidato kemenangan
      // (armsUp + bow, kocak) -> orangnya makan bakso (shrug) -> balik slump.
      P.push(udin([-0.35, 0, 7.2], {...seq(lf, [[0, 'slump', 'tired'], [W('malam', 'hilang.') + 10, 'think', 'worried'], [W('malam', 'lagi') + 6, 'facepalm', 'sad'],
        [W('malam', 'membalas') - 6, 'think', 'worried'], [W('malam', 'Versi') + 4, 'nod', 'happy'], [W('malam', 'kedua') + 4, 'point', 'smirk'],
        [W('malam', 'ketiga') + 4, 'armsUp', 'grin'], [W('malam', 'kemenangan.') - 12, 'bow', 'grin'],
        [W('malam', 'bakso') - 16, 'shrug', 'neutral'], [W('malam', 'lupa.') + 6, 'slump', 'tired']]),
        gaze: [1.05, 1.25, 6.55], sweat: true}));
      break;
    case 'otak':
      P.push(udin([-0.55, 0, 7.2], {...seq(lf, [[0, 'think', 'worried'], [W('otak', 'sosial.') - 16, 'cower', 'scared'], [W('otak', 'alarm,') - 6, 'shield', 'terrified'], [W('otak', 'lewat.') - 36, 'idle', 'worried']]),
        gaze: [0.75, 1.2, 7.4], sweat: true}));
      P.push({who: 'banker', p: [0.55, 0, 7.4], seed: 3, prop: 'papers', propHand: 'R',
        ...seq(lf, [[0, 'cross', 'stern'], [W('otak', 'ditolak') + 6, 'point', 'annoyed'], [W('otak', 'lewat.') - 30, 'idle', 'neutral']]), gaze: [-0.55, 1.2, 7.2]});
      P.push({who: 'youngwoman', p: [1.35, 0, 7.5], seed: 5, prop: 'phone', propHand: 'R',
        ...seq(lf, [[0, 'cross', 'annoyed'], [W('otak', 'alarm,') + 8, 'point', 'smirk'], [W('otak', 'lewat.') - 30, 'idle', 'neutral']]), gaze: [-0.55, 1.2, 7.2]});
      break;
    case 'solusi':
      P.push(udin([-0.8, 0, 7.2], {...seq(lf, [[0, 'think', 'worried'], [W('solusi', 'tulis') - 6, 'present', 'neutral'], [W('solusi', 'kertas.') + 8, 'nod', 'happy'], [W('solusi', 'bukunya.') + 8, 'idle', 'calm'], [W('solusi', 'lupa,') + 10, 'proud', 'grin'], [W('solusi', 'semalaman.') - 22, 'think', 'worried']]),
        gaze: [1.05, 1.25, 6.55]}));
      break;
    case 'tidur': {
      // kesimpulan beat dulu (data, bukan vonis -> ambil berguna, buang menyakitkan, jangan kasih
      // kuasa mengatur tidurmu), lalu echo "Jadi, ..." dan ending tidur tenang.
      P.push(udin([-0.2, 0, 7.2], {...seq(lf, [[0, 'present', 'neutral'], [W('tidur', 'data,') + 4, 'nod', 'happy'], [W('tidur', 'vonis.') - 16, 'headShake', 'neutral'],
        [W('tidur', 'Ambil') + 4, 'present', 'happy'], [W('tidur', 'berguna,') + 6, 'nod', 'grin'], [W('tidur', 'menyakitkan,') + 6, 'shrug', 'neutral'],
        [W('tidur', 'jangan') + 4, 'cross', 'stern'], [W('tidur', 'Jadi,') + 6, 'idle', 'worried'], [W('tidur', 'besar,') + 8, 'present', 'neutral'],
        [W('tidur', 'benar.') + 8, 'nod', 'happy'], [W('tidur', 'Malam') + 6, 'tired', 'calm'], [s.len - 70, 'idle', 'closed']]),
        gaze: 'cam'}));
      break;
    }
  }
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock, nStoryCars: K.length};
}
