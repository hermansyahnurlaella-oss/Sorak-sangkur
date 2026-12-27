// SCROLL set: pedesaan backdrop at night + story boards (jam, kerupuk, hadiah acak, cahaya HP,
// solusi, kesimpulan, tidur).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import {Pedesaan} from '../../engine/kits/pedesaan/pedesaan';
import type {Stage} from './stage';
import {WORDS_REAL} from './timeline';
// board swap times: scroll -> kerupuk gag, kesimpulan -> tidur board at "Malam ini,"
const wordAt = (w: string, after: number) => WORDS_REAL.find((q) => q[1] >= after && q[0].toLowerCase() === w)?.[1] ?? 999;
const KERUPUK_AT = wordAt('satu', 11);
const TIDUR_AT = wordAt('malam', 55);
// AUDIO.voice sengaja 'udin/voice.mp3': workflow GitHub yang ada hardcoded men-decode
// public/udin/voice.mp3.b64 -> public/udin/voice.mp3; saat render kepikiran, isi .b64 itu
// diganti voice kepikiran (aslinya tersimpan di public/kepikiran/).
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'udin/voice.mp3', bed: null};
export const useSetData = () => null;
type P = {d: unknown; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
type Kind = 'hook' | 'scroll' | 'kerupuk' | 'hadiah' | 'cahaya' | 'solusi' | 'kesimpulan' | 'tidur';
const boardTex = (kind: Kind) => {
  const c = document.createElement('canvas'); c.width = 512; c.height = 640;
  const g = c.getContext('2d')!;
  const dark = kind === 'tidur' || kind === 'hook';
  g.fillStyle = dark ? '#1d2a52' : '#fdf8ec'; g.fillRect(0, 0, 512, 640);
  g.strokeStyle = '#241726'; g.lineWidth = 14; g.strokeRect(10, 10, 492, 620);
  g.textAlign = 'center';
  const header = (txt: string, col: string) => {
    g.fillStyle = col; g.fillRect(10, 10, 492, 92);
    g.fillStyle = '#fff'; g.font = '900 50px Arial'; g.fillText(txt, 256, 76);
  };
  if (kind === 'hook') {
    header('NIAT TIDUR', '#2a3a6e');
    g.fillStyle = '#f6e7b8'; g.font = '900 92px Arial'; g.fillText('22.00', 256, 250);
    g.fillStyle = '#fff'; g.font = '900 64px Arial'; g.fillText('↓ scroll ↓', 256, 380);
    g.fillStyle = '#ff9d8a'; g.font = '900 92px Arial'; g.fillText('01.00', 256, 530);
  } else if (kind === 'scroll') {
    header('SATU VIDEO LAGI', '#c8432a');
    g.fillStyle = '#241726'; g.font = '900 150px Arial'; g.fillText('▶', 256, 360);
    g.font = '900 54px Arial'; g.fillText('geser... geser...', 256, 520);
  } else if (kind === 'kerupuk') {
    header('SEPERTI KERUPUK', '#d97b29');
    g.fillStyle = '#f2c879'; g.strokeStyle = '#a8683a'; g.lineWidth = 10;
    g.beginPath(); g.ellipse(256, 330, 150, 105, 0.2, 0, 7); g.fill(); g.stroke();
    g.fillStyle = '#241726'; g.font = '900 56px Arial'; g.fillText('tidak pernah satu!', 256, 560);
  } else if (kind === 'hadiah') {
    header('HADIAH ACAK', '#7a4a9e');
    g.fillStyle = '#241726'; g.font = '900 170px Arial'; g.fillText('?', 256, 380);
    g.font = '900 50px Arial'; g.fillText('lucu? kaget? biasa?', 256, 540);
  } else if (kind === 'cahaya') {
    header('CAHAYA HP', '#d9a429');
    g.fillStyle = '#f2b234'; g.beginPath(); g.arc(256, 300, 95, 0, 7); g.fill();
    g.strokeStyle = '#d97b29'; g.lineWidth = 16; g.lineCap = 'round';
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4;
      g.beginPath(); g.moveTo(256 + Math.cos(a) * 125, 300 + Math.sin(a) * 125);
      g.lineTo(256 + Math.cos(a) * 165, 300 + Math.sin(a) * 165); g.stroke(); }
    g.fillStyle = '#241726'; g.font = '900 58px Arial'; g.fillText('otak: masih siang!', 256, 570);
  } else if (kind === 'solusi') {
    header('SEBELUM TIDUR', '#2f6fd0');
    g.textAlign = 'left'; g.font = '900 52px Arial';
    const rows = ['jauhkan HP', 'jangan ganggu', 'ganti scroll'];
    rows.forEach((txt, i) => {
      const y = 230 + i * 140;
      g.strokeStyle = '#b8b0a0'; g.lineWidth = 5; g.strokeRect(52, y - 58, 408, 104);
      g.fillStyle = '#2e8b57'; g.fillText('✓', 76, y + 20);
      g.fillStyle = '#241726'; g.fillText(txt, 148, y + 20);
    });
  } else if (kind === 'kesimpulan') {
    header('KESIMPULAN', '#2e8b57');
    g.fillStyle = '#241726'; g.font = '900 62px Arial';
    g.fillText('bukan kurang niat', 256, 270);
    g.fillStyle = '#2e8b57'; g.font = '900 66px Arial';
    g.fillText('jauhkan', 256, 420); g.fillText('pemicunya!', 256, 510);
  } else {
    g.fillStyle = '#f6e7b8'; g.beginPath(); g.arc(190, 240, 110, 0, 7); g.fill();
    g.fillStyle = '#1d2a52'; g.beginPath(); g.arc(248, 205, 96, 0, 7); g.fill();
    g.fillStyle = '#fff'; g.font = '900 44px Arial';
    [[90, 120], [400, 140], [440, 300], [80, 420], [360, 470]].forEach(([x, y]) => g.fillText('✦', x, y));
    g.font = '900 96px Arial'; g.fillText('Z z z', 300, 430);
    g.font = '900 52px Arial'; g.fillText('tidur lebih awal', 256, 580);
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
export const SetBefore: React.FC<P> = ({f}) => {
  const shot = shotAt(f).name;
  const tod = shot === 'solusi' ? 'golden' as const : shot === 'cahaya' ? 'day' as const : 'night' as const;
  return (<>
    <Pedesaan tod={tod} f={f} />
    {shot === 'hook' && <Board kind="hook" p={[1.15, 1.55, 6.55]} />}
    {shot === 'scroll' && <Board kind={f / 30 >= KERUPUK_AT ? 'kerupuk' : 'scroll'} p={[1.05, 1.25, 6.55]} />}
    {shot === 'hadiah' && <Board kind="hadiah" p={[1.05, 1.25, 6.55]} />}
    {shot === 'cahaya' && <Board kind="cahaya" p={[1.05, 1.25, 6.55]} />}
    {shot === 'solusi' && <Board kind="solusi" p={[1.05, 1.25, 6.55]} />}
    {shot === 'tidur' && <Board kind={f / 30 >= TIDUR_AT ? 'tidur' : 'kesimpulan'} p={[1.05, 1.25, 6.55]} />}
  </>);
};
export const SetAfter: React.FC<P> = () => null;
