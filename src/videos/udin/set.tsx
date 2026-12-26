// UDIN set: downtown sidewalk + grocery facade, plus story boards (midnight clock, full calendar).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car} from '../../engine/kits/downtown/street';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'udin/voice.mp3', bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
const boardTex = (kind: 'clock' | 'calendar') => {
  const c = document.createElement('canvas'); c.width = 512; c.height = 640;
  const g = c.getContext('2d')!;
  g.fillStyle = '#fdf8ec'; g.fillRect(0, 0, 512, 640);
  g.strokeStyle = '#241726'; g.lineWidth = 14; g.strokeRect(10, 10, 492, 620);
  if (kind === 'clock') {
    g.fillStyle = '#c8432a'; g.fillRect(10, 10, 492, 92);
    g.fillStyle = '#fff'; g.font = '900 54px Arial'; g.textAlign = 'center'; g.fillText('00.00', 256, 76);
    g.beginPath(); g.arc(256, 360, 185, 0, 7); g.fillStyle = '#fff'; g.fill(); g.lineWidth = 16; g.strokeStyle = '#241726'; g.stroke();
    for (let i = 1; i <= 12; i++) { const a = (i / 12) * Math.PI * 2;
      g.fillStyle = '#241726'; g.font = '900 40px Arial'; g.fillText(String(i), 256 + Math.sin(a) * 140, 372 - Math.cos(a) * 140); }
    g.lineWidth = 18; g.beginPath(); g.moveTo(256, 360); g.lineTo(256, 225); g.stroke();
    g.lineWidth = 12; g.beginPath(); g.moveTo(256, 360); g.lineTo(256, 195); g.stroke();
    g.fillStyle = '#c8432a'; g.beginPath(); g.arc(256, 360, 18, 0, 7); g.fill();
  } else {
    g.fillStyle = '#2f6fd0'; g.fillRect(10, 10, 492, 92);
    g.fillStyle = '#fff'; g.font = '900 52px Arial'; g.textAlign = 'center'; g.fillText('JADWAL', 256, 76);
    for (let r = 0; r < 5; r++) for (let col = 0; col < 7; col++) {
      const x = 42 + col * 62, y = 140 + r * 92;
      g.strokeStyle = '#b8b0a0'; g.lineWidth = 4; g.strokeRect(x, y, 54, 80);
      g.strokeStyle = '#c8432a'; g.lineWidth = 11; g.beginPath();
      g.moveTo(x + 9, y + 12); g.lineTo(x + 45, y + 68); g.moveTo(x + 45, y + 12); g.lineTo(x + 9, y + 68); g.stroke();
    }
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
};
const Board: React.FC<{kind: 'clock' | 'calendar'; p: [number, number, number]}> = ({kind, p}) => {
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
  const shot = shotAt(f).name;
  return (<>
    <Set m={d} f={f} /><Town tod={shot === 'pulang' || shot === 'kecil' ? 'golden' : tod} /><StreetClock hours={st.clock} />
    {st.cars.map((c, i) => <Car key={i} c={c} />)}
    {shot === 'hook' && <Board kind="clock" p={[1.15, 1.55, 6.55]} />}
    {shot === 'kalender' && <Board kind="calendar" p={[1.05, 1.25, 6.55]} />}
  </>);
};
export const SetAfter: React.FC<P> = () => null;
