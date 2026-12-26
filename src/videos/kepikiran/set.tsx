// KEPIKIRAN set: downtown sidewalk + grocery facade, plus story boards (comment bubbles, loop, alarm, checklist, moon).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car} from '../../engine/kits/downtown/street';
import type {Stage} from './stage';
import {WORDS_REAL} from './timeline';
// board swap times (voice seconds): loop -> bakso gag, kesimpulan -> tidur board at "Malam ini,"
const wordAt = (w: string, after: number) => WORDS_REAL.find((q) => q[1] >= after && q[0].toLowerCase() === w)?.[1] ?? 999;
const BAKSO_AT = wordAt('padahal', 20);
const TIDUR_AT = wordAt('malam', 60);
// AUDIO.voice sengaja 'udin/voice.mp3': workflow GitHub yang ada hardcoded men-decode
// public/udin/voice.mp3.b64 -> public/udin/voice.mp3; saat render kepikiran, isi .b64 itu
// diganti voice kepikiran (aslinya tersimpan di public/kepikiran/).
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'udin/voice.mp3', bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
type Kind = 'hook' | 'loop' | 'bakso' | 'alarm' | 'solusi' | 'kesimpulan' | 'tidur';
const boardTex = (kind: Kind) => {
  const c = document.createElement('canvas'); c.width = 512; c.height = 640;
  const g = c.getContext('2d')!;
  const dark = kind === 'tidur';
  g.fillStyle = dark ? '#1d2a52' : '#fdf8ec'; g.fillRect(0, 0, 512, 640);
  g.strokeStyle = '#241726'; g.lineWidth = 14; g.strokeRect(10, 10, 492, 620);
  g.textAlign = 'center';
  const header = (txt: string, col: string) => {
    g.fillStyle = col; g.fillRect(10, 10, 492, 92);
    g.fillStyle = '#fff'; g.font = '900 50px Arial'; g.fillText(txt, 256, 76);
  };
  const bubble = (x: number, y: number, w: number, h: number, col: string) => {
    g.fillStyle = col; g.beginPath(); g.roundRect(x, y, w, h, 36); g.fill();
    g.beginPath(); g.moveTo(x + 70, y + h - 4); g.lineTo(x + 46, y + h + 44); g.lineTo(x + 128, y + h - 4); g.fill();
  };
  if (kind === 'hook') {
    header('KOMENTAR', '#c8432a');
    bubble(56, 150, 400, 190, '#f6c9bd');
    g.fillStyle = '#8c2415'; g.font = '900 84px Arial'; g.fillText('1 pedas!', 256, 268);
    g.fillStyle = '#e58aa5'; g.font = '900 54px Arial';
    g.fillText('♥♥♥♥♥', 256, 470); g.fillText('♥♥♥♥♥', 256, 536);
    g.fillStyle = '#241726'; g.font = '900 46px Arial'; g.fillText('10 pujian', 256, 606);
  } else if (kind === 'loop') {
    header('00.00', '#2a3a6e');
    g.strokeStyle = '#c8432a'; g.lineWidth = 30; g.lineCap = 'round';
    g.beginPath(); g.arc(256, 340, 140, -0.4, 4.4); g.stroke();
    g.fillStyle = '#c8432a'; g.beginPath();
    g.moveTo(398, 268); g.lineTo(452, 352); g.lineTo(348, 356); g.closePath(); g.fill();
    g.fillStyle = '#241726'; g.font = '900 62px Arial'; g.fillText('lagi...', 256, 362);
    g.font = '900 48px Arial'; g.fillText('berputar terus', 256, 586);
  } else if (kind === 'bakso') {
    header('BAKSO', '#d97b29');
    g.strokeStyle = '#b8b0a0'; g.lineWidth = 10; g.lineCap = 'round';
    [196, 256, 316].forEach((x) => { g.beginPath(); g.moveTo(x, 300); g.quadraticCurveTo(x - 26, 248, x, 196); g.stroke(); });
    g.fillStyle = '#a8683a';
    [[176, 336], [256, 322], [336, 336]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 42, 0, 7); g.fill(); });
    g.fillStyle = '#2f6fd0'; g.beginPath(); g.arc(256, 348, 176, 0.12 * Math.PI, 0.88 * Math.PI); g.closePath(); g.fill();
    g.strokeStyle = '#241726'; g.lineWidth = 10; g.beginPath(); g.arc(256, 348, 176, 0.12 * Math.PI, 0.88 * Math.PI); g.closePath(); g.stroke();
    g.fillStyle = '#241726'; g.font = '900 52px Arial'; g.fillText('sudah lupa', 256, 596);
  } else if (kind === 'alarm') {
    header('ALARM', '#c8432a');
    g.fillStyle = '#f2b234'; g.strokeStyle = '#241726'; g.lineWidth = 12;
    g.beginPath(); g.moveTo(256, 150); g.lineTo(420, 430); g.lineTo(92, 430); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#241726'; g.font = '900 170px Arial'; g.fillText('!', 256, 402);
    g.font = '900 54px Arial'; g.fillText('ANCAMAN', 256, 522); g.fillText('SOSIAL', 256, 590);
  } else if (kind === 'solusi') {
    header('SEBELUM TIDUR', '#2f6fd0');
    g.textAlign = 'left'; g.font = '900 56px Arial';
    const rows: [string, string][] = [['tulis', '#2e8b57'], ['10 menit', '#2e8b57'], ['mereka lupa', '#2e8b57']];
    rows.forEach(([txt, col], i) => {
      const y = 230 + i * 140;
      g.strokeStyle = '#b8b0a0'; g.lineWidth = 5; g.strokeRect(52, y - 58, 408, 104);
      g.fillStyle = col; g.fillText('✓', 76, y + 20);
      g.fillStyle = '#241726'; g.fillText(txt, 148, y + 20);
    });
  } else if (kind === 'kesimpulan') {
    header('KESIMPULAN', '#2e8b57');
    g.font = '900 76px Arial';
    g.fillStyle = '#2e8b57'; g.fillText('✓ data', 256, 262);
    g.fillStyle = '#c8432a'; g.fillText('✗ vonis', 256, 372);
    g.strokeStyle = '#b8b0a0'; g.lineWidth = 6;
    g.beginPath(); g.moveTo(72, 424); g.lineTo(440, 424); g.stroke();
    g.fillStyle = '#241726'; g.font = '900 44px Arial';
    g.fillText('ambil yang berguna', 256, 512);
    g.fillText('buang sisanya', 256, 584);
  } else {
    g.fillStyle = '#f6e7b8'; g.beginPath(); g.arc(190, 240, 110, 0, 7); g.fill();
    g.fillStyle = '#1d2a52'; g.beginPath(); g.arc(248, 205, 96, 0, 7); g.fill();
    g.fillStyle = '#fff'; g.font = '900 44px Arial';
    [[90, 120], [400, 140], [440, 300], [80, 420], [360, 470]].forEach(([x, y]) => g.fillText('✦', x, y));
    g.font = '900 96px Arial'; g.fillText('Z z z', 300, 430);
    g.font = '900 52px Arial'; g.fillText('tidur tenang', 256, 580);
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
  const shot = shotAt(f).name;
  return (<>
    <Set m={d} f={f} /><Town tod={shot === 'solusi' ? 'golden' : tod} /><StreetClock hours={st.clock} />
    {st.cars.map((c, i) => <Car key={i} c={c} />)}
    {shot === 'hook' && <Board kind="hook" p={[1.15, 1.55, 6.55]} />}
    {shot === 'malam' && <Board kind={f / 30 >= BAKSO_AT ? 'bakso' : 'loop'} p={[1.05, 1.25, 6.55]} />}
    {shot === 'otak' && <Board kind="alarm" p={[-1.35, 1.5, 6.55]} />}
    {shot === 'solusi' && <Board kind="solusi" p={[1.05, 1.25, 6.55]} />}
    {shot === 'tidur' && <Board kind={f / 30 >= TIDUR_AT ? 'tidur' : 'kesimpulan'} p={[1.05, 1.25, 6.55]} />}
  </>);
};
export const SetAfter: React.FC<P> = () => null;
