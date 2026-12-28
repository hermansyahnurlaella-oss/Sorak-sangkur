// PIKIRAN-RAMAI set: pedesaan backdrop (night / day beat / golden solusi) + story boards
// (antre masalah, otak baru sempat, otak berjaga, daftar besok, kesimpulan, tidur).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import {Pedesaan} from '../../engine/kits/pedesaan/pedesaan';
import type {Stage} from './stage';
import {WORDS_REAL} from './timeline';
// board swap: kesimpulan -> tidur board at "Titipkan"
const wordAt = (w: string, after: number) => WORDS_REAL.find((q) => q[1] >= after && q[0].toLowerCase() === w)?.[1] ?? 999;
const TIDUR_AT = wordAt('titipkan', 60);
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'udin/voice.mp3', bed: null};
export const useSetData = () => null;
type P = {d: unknown; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
type Kind = 'hook' | 'antre' | 'sepi' | 'waspada' | 'solusi' | 'kesimpulan' | 'tidur';
const boardTex = (kind: Kind) => {
  const c = document.createElement('canvas'); c.width = 512; c.height = 640;
  const g = c.getContext('2d')!;
  const dark = kind === 'tidur' || kind === 'hook' || kind === 'waspada';
  g.fillStyle = dark ? '#1d2a52' : '#fdf8ec'; g.fillRect(0, 0, 512, 640);
  g.strokeStyle = '#241726'; g.lineWidth = 14; g.strokeRect(10, 10, 492, 620);
  g.textAlign = 'center';
  const header = (txt: string, col: string) => {
    g.fillStyle = col; g.fillRect(10, 10, 492, 92);
    g.fillStyle = '#fff'; g.font = '900 50px Arial'; g.fillText(txt, 256, 76);
  };
  if (kind === 'hook') {
    header('SIANG TENANG', '#2a3a6e');
    g.fillStyle = '#f6e7b8'; g.font = '900 96px Arial'; g.fillText('MALAM?', 256, 260);
    g.fillStyle = '#fff'; g.font = '900 58px Arial'; g.fillText('semua masalah', 256, 390);
    g.fillStyle = '#ffd23e'; g.font = '900 110px Arial'; g.fillText('ANTRE!', 256, 540);
  } else if (kind === 'antre') {
    header('ANTRE MASALAH', '#c8432a');
    g.textAlign = 'left'; g.font = '900 48px Arial';
    const rows = ['1  tagihan', '2  chat belum dibalas', '3  kata-kata lama'];
    rows.forEach((txt, i) => {
      const y = 230 + i * 140;
      g.strokeStyle = '#b8b0a0'; g.lineWidth = 5; g.strokeRect(40, y - 58, 432, 104);
      g.fillStyle = '#241726'; g.font = `900 ${txt.length > 18 ? 40 : 50}px Arial`;
      g.fillText(txt, 64, y + 18);
    });
  } else if (kind === 'sepi') {
    header('OTAK BARU SEMPAT', '#d9a429');
    g.fillStyle = '#f2b234'; g.beginPath(); g.arc(140, 260, 72, 0, 7); g.fill();
    g.strokeStyle = '#d97b29'; g.lineWidth = 13; g.lineCap = 'round';
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4;
      g.beginPath(); g.moveTo(140 + Math.cos(a) * 96, 260 + Math.sin(a) * 96);
      g.lineTo(140 + Math.cos(a) * 128, 260 + Math.sin(a) * 128); g.stroke(); }
    g.fillStyle = '#241726'; g.font = '900 46px Arial'; g.fillText('siang: sibuk', 140, 420);
    g.fillStyle = '#2a3a6e'; g.beginPath(); g.arc(380, 260, 72, 0, 7); g.fill();
    g.fillStyle = '#fdf8ec'; g.beginPath(); g.arc(414, 232, 60, 0, 7); g.fill();
    g.fillStyle = '#241726'; g.fillText('malam: sepi', 380, 420);
    g.fillStyle = '#c8432a'; g.font = '900 54px Arial'; g.fillText('→ antrean dibuka', 256, 560);
  } else if (kind === 'waspada') {
    header('OTAK BERJAGA', '#7a4a9e');
    g.fillStyle = '#f6e7b8'; g.font = '900 92px Arial'; g.fillText('02.00', 256, 260);
    g.fillStyle = '#5a6b8a'; g.beginPath();
    g.moveTo(86, 540); g.lineTo(256, 330); g.lineTo(426, 540); g.closePath(); g.fill();
    g.fillStyle = '#fff'; g.beginPath();
    g.moveTo(212, 386); g.lineTo(256, 330); g.lineTo(300, 386); g.lineTo(272, 404); g.lineTo(256, 388); g.lineTo(240, 404);
    g.closePath(); g.fill();
    g.fillStyle = '#ffd23e'; g.font = '900 50px Arial'; g.fillText('kecil = gunung!', 256, 600);
  } else if (kind === 'solusi') {
    header('DAFTAR BESOK', '#2f6fd0');
    g.textAlign = 'left'; g.font = '900 48px Arial';
    const rows = ['tulis masalahnya', 'satu langkah kecil', 'sudah dicatat'];
    rows.forEach((txt, i) => {
      const y = 230 + i * 140;
      g.strokeStyle = '#b8b0a0'; g.lineWidth = 5; g.strokeRect(40, y - 58, 432, 104);
      g.fillStyle = '#2e8b57'; g.font = '900 52px Arial'; g.fillText('✓', 60, y + 20);
      g.fillStyle = '#241726'; g.font = `900 ${txt.length > 16 ? 42 : 50}px Arial`;
      g.fillText(txt, 128, y + 18);
    });
  } else if (kind === 'kesimpulan') {
    header('KESIMPULAN', '#2e8b57');
    g.fillStyle = '#241726'; g.font = '900 62px Arial';
    g.fillText('bukan lemah', 256, 270);
    g.fillStyle = '#2e8b57'; g.font = '900 60px Arial';
    g.fillText('otak baru sempat', 256, 420); g.fillText('memproses', 256, 510);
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
export const SetBefore: React.FC<P> = ({f}) => {
  const shot = shotAt(f).name;
  const tod = shot === 'solusi' ? 'golden' as const : shot === 'sepi' ? 'day' as const : 'night' as const;
  return (<>
    <Pedesaan tod={tod} f={f} />
    {shot === 'hook' && <Board kind="hook" p={[1.15, 1.55, 6.55]} />}
    {shot === 'antre' && <Board kind="antre" p={[1.05, 1.25, 6.55]} />}
    {shot === 'sepi' && <Board kind="sepi" p={[1.05, 1.25, 6.55]} />}
    {shot === 'waspada' && <Board kind="waspada" p={[1.05, 1.25, 6.55]} />}
    {shot === 'solusi' && <Board kind="solusi" p={[1.05, 1.25, 6.55]} />}
    {shot === 'tidur' && <Board kind={f / 30 >= TIDUR_AT ? 'tidur' : 'kesimpulan'} p={[1.05, 1.25, 6.55]} />}
  </>);
};
export const SetAfter: React.FC<P> = () => null;
