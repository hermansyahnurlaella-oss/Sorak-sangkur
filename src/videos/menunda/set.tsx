// MENUNDA set: downtown sidewalk + grocery facade, plus story boards (task, scroll, misterius,
// comfort, perfect, mi instan, checklist, kesimpulan). Papan scroll/takut berganti di beat kocak.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt, W} from '../../engine/core/clock';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car} from '../../engine/kits/downtown/street';
import type {Stage} from './stage';
// Workflow GitHub hardcoded men-decode public/udin/voice.mp3.b64 -> public/udin/voice.mp3 dan
// file workflow tidak bisa diubah Muse, jadi voice menunda ditunjuk lewat path udin; saat giliran
// render isi public/udin/voice.mp3.b64 diganti voice menunda (aslinya di public/menunda/).
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'udin/voice.mp3', bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
type Kind = 'task' | 'scroll' | 'misterius' | 'nyaman' | 'sempurna' | 'mi' | 'checklist' | 'kesimpulan';
const boardTex = (kind: Kind) => {
  const c = document.createElement('canvas'); c.width = 512; c.height = 640;
  const g = c.getContext('2d')!;
  g.fillStyle = '#fdf8ec'; g.fillRect(0, 0, 512, 640);
  g.strokeStyle = '#241726'; g.lineWidth = 14; g.strokeRect(10, 10, 492, 620);
  const head = (col: string, title: string) => {
    g.fillStyle = col; g.fillRect(10, 10, 492, 92);
    g.fillStyle = '#fff'; g.font = '900 52px Arial'; g.textAlign = 'center'; g.fillText(title, 256, 76);
    g.fillStyle = '#241726';
  };
  const line = (txt: string, y: number, size = 56, col = '#241726') => {
    g.fillStyle = col; g.font = `900 ${size}px Arial`; g.textAlign = 'center'; g.fillText(txt, 256, y);
  };
  if (kind === 'task') {
    head('#c8432a', 'TUGAS');
    line('10', 330, 190, '#c8432a'); line('MENIT', 440, 84);
    line('ditunda 3 hari?!', 560, 52, '#c8432a');
  } else if (kind === 'scroll') {
    head('#2f6fd0', 'HP');
    line('scroll...', 230, 64); line('scroll...', 330, 64, '#8a90a8');
    line("'sebentar saja'", 460, 54, '#2f6fd0');
    line("'lima menit lagi'", 560, 54, '#2f6fd0');
  } else if (kind === 'misterius') {
    head('#2f6fd0', '5 MENIT');
    line('=', 280, 90);
    line('2 JAM?!', 430, 110, '#c8432a');
    line('satuan misterius', 560, 48, '#8a90a8');
  } else if (kind === 'nyaman') {
    head('#e08a2e', 'OTAK');
    line('NYAMAN', 270, 76, '#e08a2e'); line('SEKARANG', 365, 76, '#e08a2e');
    line('lega nanti?', 520, 54, '#8a90a8');
  } else if (kind === 'sempurna') {
    head('#7a4fc4', 'HARUS');
    line('SEMPURNA?', 300, 66, '#7a4fc4');
    line('?', 540, 200, '#7a4fc4');
  } else if (kind === 'mi') {
    head('#c8432a', 'MI INSTAN');
    line('nunggu chef?', 260, 56);
    line('mi lembek...', 390, 60, '#c8432a');
    line('perut bunyi!', 520, 60, '#c8432a');
  } else if (kind === 'kesimpulan') {
    head('#1a8a7a', 'KESIMPULAN');
    line('BUKAN', 250, 76, '#1a8a7a'); line('PEMALAS', 345, 76, '#1a8a7a');
    line('kecilkan langkah', 470, 48);
    line('rayakan mulai!', 560, 52, '#1a8a7a');
  } else {
    head('#2e9e5b', '2 MENIT');
    const items = ['buka file', 'satu kalimat', 'berhenti'];
    items.forEach((txt, i) => {
      const y = 230 + i * 140;
      g.strokeStyle = '#241726'; g.lineWidth = 8; g.strokeRect(60, y - 44, 52, 52);
      g.fillStyle = '#241726'; g.font = '900 52px Arial'; g.textAlign = 'left'; g.fillText(txt, 140, y);
    });
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
};
const Board: React.FC<{kind: Kind; p: [number, number, number]}> = ({kind, p}) => {
  const tex = useMemo(() => boardTex(kind), [kind]);
  return (<group position={p} rotation={[0, -0.12, 0]}>
    <mesh position={[0, 0, -0.035]} castShadow><boxGeometry args={[0.92, 1.16, 0.05]} />
      <meshToonMaterial color="#7a4a28" /></mesh>
    <mesh position={[0, 0, 0.001]}><planeGeometry args={[0.84, 1.05]} />
      <meshBasicMaterial map={tex} /></mesh>
    {[-0.34, 0.34].map((x) => <mesh key={x} position={[x, -0.92, -0.05]} rotation={[0.1, 0, x > 0 ? -0.08 : 0.08]} castShadow>
      <boxGeometry args={[0.06, 0.85, 0.06]} /><meshToonMaterial color="#5a3a20" /></mesh>)}
  </group>);
};
export const SetBefore: React.FC<P> = ({d, f, st, tod}) => {
  const s = shotAt(f), shot = s.name;
  return (<>
    <Set m={d} f={f} /><Town tod={shot === 'selesai' ? 'golden' : tod} /><StreetClock hours={st.clock} />
    {st.cars.map((c, i) => <Car key={i} c={c} />)}
    {shot === 'hook' && <Board kind="task" p={[1.15, 1.55, 6.55]} />}
    {shot === 'scroll' && <Board kind={s.lf < W('scroll', 'Padahal') ? 'scroll' : 'misterius'} p={[1.05, 1.25, 6.55]} />}
    {shot === 'otak' && <Board kind="nyaman" p={[1.05, 1.25, 6.55]} />}
    {shot === 'takut' && <Board kind={s.lf < W('takut', 'Ibarat') ? 'sempurna' : 'mi'} p={[1.05, 1.25, 6.55]} />}
    {shot === 'solusi' && <Board kind="checklist" p={[1.05, 1.25, 6.55]} />}
    {shot === 'kesimpulan' && <Board kind="kesimpulan" p={[1.05, 1.25, 6.55]} />}
  </>);
};
export const SetAfter: React.FC<P> = () => null;
