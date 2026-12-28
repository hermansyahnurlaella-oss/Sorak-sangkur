// GAGAL set: pedesaan backdrop (day, golden ending) + story boards (penonton imajiner,
// harga cabai, rasa malu/toa, gagal=data, orang lain sibuk, langkah kecil, kesimpulan, mulai).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import {Pedesaan} from '../../engine/kits/pedesaan/pedesaan';
import type {Stage} from './stage';
import {WORDS_REAL} from './timeline';
// board swap times
const wordAt = (w: string, after: number) => WORDS_REAL.find((q) => q[1] >= after && q[0].toLowerCase() === w)?.[1] ?? 999;
const CABAI_AT = wordAt('padahal', 7);
const TOA_AT = wordAt('sekarang,', 17);
const KESIMPULAN_AT = wordAt('kesimpulannya,', 50);
const MULAI_AT = wordAt('jadi', 56);
// AUDIO.voice 'gagal/voice.mp3' (file asli di public/gagal/; tahap render menyesuaikan jalur workflow).
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'gagal/voice.mp3', bed: null};
export const useSetData = () => null;
type P = {d: unknown; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
type Kind = 'hook' | 'penonton' | 'cabai' | 'malu' | 'toa' | 'data' | 'sibuk' | 'coba' | 'kesimpulan' | 'mulai';
const boardTex = (kind: Kind) => {
  const c = document.createElement('canvas'); c.width = 512; c.height = 640;
  const g = c.getContext('2d')!;
  g.fillStyle = '#fdf8ec'; g.fillRect(0, 0, 512, 640);
  g.strokeStyle = '#241726'; g.lineWidth = 14; g.strokeRect(10, 10, 492, 620);
  g.textAlign = 'center';
  const header = (txt: string, col: string) => {
    g.fillStyle = col; g.fillRect(10, 10, 492, 92);
    g.fillStyle = '#fff'; g.font = '900 46px Arial'; g.fillText(txt, 256, 74);
  };
  const rows = (items: string[], mark: string, col: string) => {
    g.textAlign = 'left'; g.font = '900 50px Arial';
    items.forEach((txt, i) => {
      const y = 230 + i * 140;
      g.strokeStyle = '#b8b0a0'; g.lineWidth = 5; g.strokeRect(52, y - 58, 408, 104);
      g.fillStyle = col; g.fillText(mark, 76, y + 20);
      g.fillStyle = '#241726'; g.fillText(txt, 148, y + 20);
    });
  };
  if (kind === 'hook') {
    header('BELUM MULAI', '#c8432a');
    g.fillStyle = '#241726'; g.font = '900 66px Arial';
    g.fillText('SUDAH TAKUT', 256, 240);
    g.fillStyle = '#d9a429'; g.font = '900 110px Arial'; g.fillText('GAGAL?', 256, 370);
    g.fillStyle = '#241726'; g.font = '900 50px Arial';
    g.fillText('penontonnya cuma', 256, 480); g.fillText('pikiran sendiri!', 256, 550);
  } else if (kind === 'penonton') {
    header('PENONTON IMAJINER', '#7a4a9e');
    [150, 256, 362].forEach((x) => { g.fillStyle = '#fff'; g.beginPath(); g.ellipse(x, 300, 44, 30, 0, 0, 7); g.fill();
      g.strokeStyle = '#241726'; g.lineWidth = 6; g.stroke();
      g.fillStyle = '#241726'; g.beginPath(); g.arc(x, 300, 13, 0, 7); g.fill(); });
    g.font = '900 56px Arial'; g.fillText('semua tertawa?', 256, 500);
    g.font = '900 44px Arial'; g.fillStyle = '#7a4a9e'; g.fillText('(di kepala Udin)', 256, 570);
  } else if (kind === 'cabai') {
    header('HARGA CABAI', '#c8432a');
    g.fillStyle = '#d93a2a'; g.beginPath(); g.ellipse(256, 330, 60, 140, 0.5, 0, 7); g.fill();
    g.strokeStyle = '#2e8b57'; g.lineWidth = 18; g.lineCap = 'round';
    g.beginPath(); g.moveTo(330, 215); g.quadraticCurveTo(380, 160, 420, 175); g.stroke();
    g.fillStyle = '#241726'; g.font = '900 54px Arial'; g.fillText('tetangga sibuk ini!', 256, 570);
  } else if (kind === 'malu') {
    header('RASA MALU', '#d97b29');
    g.fillStyle = '#f2b234'; g.beginPath();
    g.moveTo(256, 180); g.lineTo(400, 430); g.lineTo(112, 430); g.closePath(); g.fill();
    g.strokeStyle = '#241726'; g.lineWidth = 10; g.stroke();
    g.fillStyle = '#241726'; g.font = '900 150px Arial'; g.fillText('!', 256, 405);
    g.font = '900 56px Arial'; g.fillText('otak: bahaya!', 256, 550);
  } else if (kind === 'toa') {
    header('KOMENTAR MIRING', '#2a3a6e');
    g.fillStyle = '#8a94a6'; g.beginPath();
    g.moveTo(150, 300); g.lineTo(380, 190); g.lineTo(380, 450); g.lineTo(150, 360); g.closePath(); g.fill();
    g.strokeStyle = '#241726'; g.lineWidth = 8; g.stroke();
    g.fillStyle = '#5a6474'; g.fillRect(110, 295, 45, 70);
    g.fillStyle = '#241726'; g.font = '900 52px Arial'; g.fillText('terasa diumumkan!', 256, 570);
  } else if (kind === 'data') {
    header('GAGAL = DATA', '#2f6fd0');
    g.font = '900 58px Arial'; g.fillStyle = '#c8432a'; g.fillText('cara ini ✗', 256, 270);
    g.fillStyle = '#241726'; g.font = '900 70px Arial'; g.fillText('↓', 256, 380);
    g.fillStyle = '#2e8b57'; g.font = '900 58px Arial'; g.fillText('coba cara lain ✓', 256, 500);
  } else if (kind === 'sibuk') {
    header('ORANG LAIN SIBUK', '#2e8b57');
    rows(['cicilan', 'kerjaan', 'pikirannya'], '•', '#2e8b57');
  } else if (kind === 'coba') {
    header('LANGKAH KECIL', '#2f6fd0');
    rows(['posting satu', 'coba satu', 'belajar satu'], '✓', '#2e8b57');
  } else if (kind === 'kesimpulan') {
    header('KESIMPULAN', '#2e8b57');
    g.fillStyle = '#241726'; g.font = '900 58px Arial';
    g.fillText('yang menertawakan', 256, 270); g.fillText('kita itu...', 256, 345);
    g.fillStyle = '#d9a429'; g.font = '900 64px Arial';
    g.fillText('bayangan di', 256, 470); g.fillText('kepala sendiri!', 256, 550);
  } else {
    header('MULAI DULU', '#d97b29');
    g.font = '900 56px Arial'; g.fillStyle = '#241726';
    g.fillText('gagal = pelajaran', 256, 290);
    g.fillText('berhasil = bukti', 256, 400);
    g.fillStyle = '#2e8b57'; g.font = '900 64px Arial'; g.fillText('mulai saja!', 256, 540);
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
  const tod = shot === 'coba' ? 'golden' as const : 'day' as const;
  const t = f / 30;
  return (<>
    <Pedesaan tod={tod} f={f} />
    {shot === 'hook' && <Board kind="hook" p={[1.15, 1.55, 6.55]} />}
    {shot === 'penonton' && <Board kind={t >= CABAI_AT ? 'cabai' : 'penonton'} p={[1.05, 1.25, 6.55]} />}
    {shot === 'malu' && <Board kind={t >= TOA_AT ? 'toa' : 'malu'} p={[1.05, 1.25, 6.55]} />}
    {shot === 'data' && <Board kind="data" p={[1.05, 1.25, 6.55]} />}
    {shot === 'sibuk' && <Board kind="sibuk" p={[1.05, 1.25, 6.55]} />}
    {shot === 'coba' && <Board kind={t >= MULAI_AT ? 'mulai' : t >= KESIMPULAN_AT ? 'kesimpulan' : 'coba'} p={[1.05, 1.25, 6.55]} />}
  </>);
};
export const SetAfter: React.FC<P> = () => null;
