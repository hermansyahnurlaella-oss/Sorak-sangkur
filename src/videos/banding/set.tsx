// BANDING set: pedesaan backdrop siang/golden + story boards (5 menit vs 5 tahun, kabar pagi,
// dompet struk, panggung vs dapur, ikan manjat pohon, bab hidup, kesimpulan, minder).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import {Pedesaan} from '../../engine/kits/pedesaan/pedesaan';
import type {Stage} from './stage';
import {WORDS_REAL} from './timeline';
// board swap times: lihat -> dompet gag, kesimpulan -> minder board at "Yang perlu dikalahkan"
const wordAt = (w: string, after: number) => WORDS_REAL.find((q) => q[1] >= after && q[0].toLowerCase() === w)?.[1] ?? 999;
const DOMPET_AT = wordAt('dompetnya', 8);
const MINDER_AT = wordAt('yang', 58);
// AUDIO.voice sengaja 'udin/voice.mp3': workflow GitHub yang ada hardcoded men-decode
// public/udin/voice.mp3.b64 -> public/udin/voice.mp3; saat render banding, isi .b64 itu
// diganti voice banding (aslinya tersimpan di public/banding/).
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'udin/voice.mp3', bed: null};
export const useSetData = () => null;
type P = {d: unknown; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
type Kind = 'hook' | 'lihat' | 'dompet' | 'penggaris' | 'ikan' | 'bab' | 'kesimpulan' | 'minder';
const boardTex = (kind: Kind) => {
  const c = document.createElement('canvas'); c.width = 512; c.height = 640;
  const g = c.getContext('2d')!;
  g.fillStyle = '#fdf8ec'; g.fillRect(0, 0, 512, 640);
  g.strokeStyle = '#241726'; g.lineWidth = 14; g.strokeRect(10, 10, 492, 620);
  g.textAlign = 'center';
  const header = (txt: string, col: string) => {
    g.fillStyle = col; g.fillRect(10, 10, 492, 92);
    g.fillStyle = '#fff'; g.font = `900 ${txt.length > 14 ? 42 : 50}px Arial`; g.fillText(txt, 256, 76);
  };
  const rows = (items: string[], col = '#2e8b57') => {
    g.textAlign = 'left'; g.font = '900 52px Arial';
    items.forEach((txt, i) => {
      const y = 230 + i * 140;
      g.strokeStyle = '#b8b0a0'; g.lineWidth = 5; g.strokeRect(52, y - 58, 408, 104);
      g.fillStyle = col; g.fillText('✓', 76, y + 20);
      g.fillStyle = '#241726'; g.fillText(txt, 148, y + 20);
    });
    g.textAlign = 'center';
  };
  if (kind === 'hook') {
    header('PENCAPAIAN ORANG', '#c8432a');
    g.fillStyle = '#241726'; g.font = '900 96px Arial'; g.fillText('5 MENIT', 256, 250);
    g.fillStyle = '#d97b29'; g.font = '900 60px Arial'; g.fillText('↓ merasa ↓', 256, 380);
    g.fillStyle = '#c8432a'; g.font = '900 68px Arial'; g.fillText('TERTINGGAL', 256, 500);
    g.font = '900 80px Arial'; g.fillText('5 TAHUN?', 256, 595);
  } else if (kind === 'lihat') {
    header('KABAR PAGI INI', '#c8432a');
    rows(['beli rumah', 'naik jabatan', 'liburan LN']);
  } else if (kind === 'dompet') {
    header('ISI DOMPET UDIN', '#7a4a28');
    g.fillStyle = '#f2c879'; g.strokeStyle = '#a8683a'; g.lineWidth = 10;
    g.beginPath(); g.ellipse(256, 320, 155, 105, 0.15, 0, 7); g.fill(); g.stroke();
    g.fillStyle = '#241726'; g.font = '900 58px Arial'; g.fillText('struk belanja', 256, 330);
    g.font = '900 52px Arial'; g.fillText('sama recehan...', 256, 550);
  } else if (kind === 'penggaris') {
    header('PANGGUNG vs DAPUR', '#7a4a9e');
    g.fillStyle = '#f2b234'; g.font = '900 130px Arial'; g.fillText('★', 256, 300);
    g.fillStyle = '#241726'; g.font = '900 54px Arial';
    g.fillText('terlihat: panggungnya', 256, 420);
    g.fillStyle = '#7a4a9e';
    g.fillText('tersembunyi: dapurnya', 256, 540);
  } else if (kind === 'ikan') {
    header('IKAN MANJAT POHON', '#2f6fd0');
    g.fillStyle = '#7a4a28'; g.fillRect(360, 300, 42, 220);
    g.fillStyle = '#2e8b57';
    [[381, 240, 95], [310, 290, 70], [452, 290, 70]].forEach(([x, y, r]) => {
      g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); });
    g.fillStyle = '#f28c4a';
    g.beginPath(); g.ellipse(180, 430, 105, 55, -0.5, 0, 7); g.fill();
    g.beginPath(); g.moveTo(95, 480); g.lineTo(35, 430); g.lineTo(60, 530); g.closePath(); g.fill();
    g.fillStyle = '#241726'; g.beginPath(); g.arc(235, 405, 10, 0, 7); g.fill();
    g.font = '900 46px Arial'; g.fillText('ikannya stres,', 256, 580);
  } else if (kind === 'bab') {
    header('BAB HIDUP', '#d97b29');
    g.fillStyle = '#241726'; g.font = '900 64px Arial';
    g.fillText('BAB 10', 256, 240);
    g.font = '900 48px Arial'; g.fillText('punya orang lain', 256, 315);
    g.fillStyle = '#d97b29'; g.font = '900 60px Arial'; g.fillText('≠', 256, 405);
    g.fillStyle = '#2e8b57'; g.font = '900 64px Arial'; g.fillText('BAB 3 KITA', 256, 500);
    g.fillStyle = '#241726'; g.font = '900 44px Arial'; g.fillText('bukan berarti salah', 256, 575);
  } else if (kind === 'kesimpulan') {
    header('KESIMPULAN', '#2e8b57');
    g.fillStyle = '#241726'; g.font = '900 58px Arial';
    g.fillText('bandingkan', 256, 250);
    g.fillStyle = '#2e8b57'; g.font = '900 66px Arial';
    g.fillText('babmu sendiri!', 256, 345);
    g.fillStyle = '#241726'; g.font = '900 52px Arial';
    g.fillText('hari ini', 256, 470);
    g.fillText('vs kemarin', 256, 555);
  } else {
    header('YANG DIKALAHKAN', '#c8432a');
    g.fillStyle = '#241726'; g.font = '900 62px Arial';
    g.fillText('bukan mereka,', 256, 280);
    g.fillStyle = '#c8432a'; g.font = '900 72px Arial';
    g.fillText('tapi MINDER', 256, 410);
    g.fillStyle = '#241726'; g.font = '900 50px Arial';
    g.fillText('yang bikin berhenti', 256, 530);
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
  const tod = shot === 'bab' || shot === 'kesimpulan' ? 'golden' as const : 'day' as const;
  return (<>
    <Pedesaan tod={tod} f={f} />
    {shot === 'hook' && <Board kind="hook" p={[1.15, 1.55, 6.55]} />}
    {shot === 'lihat' && <Board kind={f / 30 >= DOMPET_AT ? 'dompet' : 'lihat'} p={[1.05, 1.25, 6.55]} />}
    {shot === 'penggaris' && <Board kind="penggaris" p={[1.05, 1.25, 6.55]} />}
    {shot === 'ikan' && <Board kind="ikan" p={[1.05, 1.25, 6.55]} />}
    {shot === 'bab' && <Board kind="bab" p={[1.05, 1.25, 6.55]} />}
    {shot === 'kesimpulan' && <Board kind={f / 30 >= MINDER_AT ? 'minder' : 'kesimpulan'} p={[1.05, 1.25, 6.55]} />}
  </>);
};
export const SetAfter: React.FC<P> = () => null;
