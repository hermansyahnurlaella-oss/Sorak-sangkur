// MAAF set: downtown sidewalk + grocery facade, plus story boards (heavy MAAF, EGO shield,
// 10 ALASAN vs 1 MAAF, MAAF = KUAT, KESIMPULAN).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car} from '../../engine/kits/downtown/street';
import type {Stage} from './stage';
import {WORDS_REAL} from './timeline';
// kuat shot swaps sepuluhboard -> kuatboard when 'Padahal minta maaf justru tanda kuat:' starts
const KUAT_BOARD_T = WORDS_REAL.find((w) => w[0] === 'Padahal' && w[1] > 45)![1];
// AUDIO.voice sengaja 'udin/voice.mp3': workflow GitHub yang ada hardcoded men-decode
// public/udin/voice.mp3.b64 -> public/udin/voice.mp3 dan tidak bisa diubah Muse.
// Saat giliran render maaf, isi public/udin/voice.mp3.b64 diganti voice maaf
// (aslinya tersimpan di public/maaf/voice.mp3 + voice.mp3.b64).
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'udin/voice.mp3', bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
type BoardKind = 'maaf' | 'ego' | 'sepuluh' | 'kuat' | 'kesimpulan';
const boardTex = (kind: BoardKind) => {
  const c = document.createElement('canvas'); c.width = 512; c.height = 640;
  const g = c.getContext('2d')!;
  g.fillStyle = '#fdf8ec'; g.fillRect(0, 0, 512, 640);
  g.strokeStyle = '#241726'; g.lineWidth = 14; g.strokeRect(10, 10, 492, 620);
  g.textAlign = 'center';
  if (kind === 'maaf') {
    g.fillStyle = '#c8432a'; g.fillRect(10, 10, 492, 110);
    g.fillStyle = '#fff'; g.font = '900 76px Arial'; g.fillText('MAAF', 256, 92);
    // dumbbell: the word feels heavy
    g.fillStyle = '#241726'; g.fillRect(96, 330, 320, 34);
    for (const [x, h] of [[70, 190], [118, 150], [362, 150], [410, 190]] as [number, number][])
      g.fillRect(x, 347 - h / 2, 34, h);
    g.fillStyle = '#c8432a'; g.font = '900 64px Arial'; g.fillText('BERAT!', 256, 540);
  } else if (kind === 'ego') {
    g.fillStyle = '#5a4a7a'; g.fillRect(10, 10, 492, 110);
    g.fillStyle = '#fff'; g.font = '900 76px Arial'; g.fillText('EGO', 256, 92);
    // shield: ego defending itself
    g.beginPath(); g.moveTo(256, 180); g.lineTo(400, 230); g.lineTo(400, 380);
    g.quadraticCurveTo(400, 500, 256, 570); g.quadraticCurveTo(112, 500, 112, 380);
    g.lineTo(112, 230); g.closePath();
    g.fillStyle = '#8a7ab8'; g.fill(); g.lineWidth = 16; g.strokeStyle = '#241726'; g.stroke();
    g.beginPath(); g.moveTo(256, 215); g.lineTo(360, 252); g.lineTo(360, 375);
    g.quadraticCurveTo(360, 465, 256, 525); g.quadraticCurveTo(152, 465, 152, 375);
    g.lineTo(152, 252); g.closePath(); g.fillStyle = '#fdf8ec'; g.fill();
    g.fillStyle = '#5a4a7a'; g.font = '900 92px Arial'; g.fillText('!', 256, 430);
  } else if (kind === 'sepuluh') {
    g.fillStyle = '#e07b24'; g.fillRect(10, 10, 492, 110);
    g.fillStyle = '#fff'; g.font = '900 62px Arial'; g.fillText('10 ALASAN', 256, 90);
    g.fillStyle = '#241726'; g.font = '900 72px Arial'; g.fillText('vs', 256, 290);
    // one short word beats ten excuses
    g.fillStyle = '#2e9e5b'; g.font = '900 64px Arial'; g.fillText('1 KATA:', 256, 430);
    g.font = '900 96px Arial'; g.fillText('MAAF', 256, 550);
  } else if (kind === 'kesimpulan') {
    g.fillStyle = '#2e9e5b'; g.fillRect(10, 10, 492, 110);
    g.fillStyle = '#fff'; g.font = '900 54px Arial'; g.fillText('KESIMPULAN', 256, 88);
    // big check: harga diri tetap aman
    g.strokeStyle = '#2e9e5b'; g.lineWidth = 44; g.lineCap = 'round'; g.lineJoin = 'round';
    g.beginPath(); g.moveTo(130, 360); g.lineTo(225, 455); g.lineTo(395, 260); g.stroke();
    g.fillStyle = '#241726'; g.font = '900 56px Arial'; g.fillText('HARGA DIRI', 256, 545);
    g.fillStyle = '#2e9e5b'; g.font = '900 56px Arial'; g.fillText('TETAP AMAN', 256, 612);
  } else {
    g.fillStyle = '#2f6fd0'; g.fillRect(10, 10, 492, 110);
    g.fillStyle = '#fff'; g.font = '900 64px Arial'; g.fillText('MAAF', 256, 90);
    g.fillStyle = '#241726'; g.font = '900 72px Arial'; g.fillText('=', 256, 250);
    // big check: apologising is strength
    g.strokeStyle = '#2e9e5b'; g.lineWidth = 44; g.lineCap = 'round'; g.lineJoin = 'round';
    g.beginPath(); g.moveTo(130, 400); g.lineTo(225, 495); g.lineTo(395, 300); g.stroke();
    g.fillStyle = '#2e9e5b'; g.font = '900 76px Arial'; g.fillText('KUAT', 256, 600);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
};
const Board: React.FC<{kind: BoardKind; p: [number, number, number]}> = ({kind, p}) => {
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
    <Set m={d} f={f} /><Town tod={shot === 'kuat' || shot === 'kesimpulan' || shot === 'lega' ? 'golden' : tod} /><StreetClock hours={st.clock} />
    {st.cars.map((c, i) => <Car key={i} c={c} />)}
    {shot === 'hook' && <Board kind="maaf" p={[1.05, 1.35, 6.55]} />}
    {shot === 'ego' && <Board kind="ego" p={[1.05, 1.35, 6.55]} />}
    {shot === 'kuat' && <Board kind={f / 30 < KUAT_BOARD_T ? 'sepuluh' : 'kuat'} p={[1.05, 1.35, 6.55]} />}
    {shot === 'kesimpulan' && <Board kind="kesimpulan" p={[1.05, 1.35, 6.55]} />}
  </>);
};
export const SetAfter: React.FC<P> = () => null;
