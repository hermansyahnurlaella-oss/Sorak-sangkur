// CINTA-TANDA set: NEW flat listicle format (adapted from the Reel Abdul sent):
// cream paper background, thick-line stick figure Udin, huge caps scene titles with yellow
// keywords, karaoke subtitles, logo pill top-centre. Rendered as DOM/SVG via the engine's
// opt-in FlatScene path (no WebGL), so it renders fast locally and on GitHub Actions.
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {WORDS_REAL, SHOT_REAL, END_REAL} from './timeline';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'udin/voice.mp3', bed: null};
export const useSetData = () => null;
export const SetBefore: React.FC<any> = () => null;
export const SetAfter: React.FC<any> = () => null;

const INK = '#191919', PAPER = '#f4ecd9', YEL = '#ffc61a', ORG = '#f5821f', TEAL = '#0e7c7b', RED = '#e2483d', BLUE = '#2f6fb2';
const FONT = '"Arial Black","Arial Rounded MT Bold",Arial,sans-serif';

type Scene = {id: string; title: [string, string?][]; sub?: string; face: 'worried' | 'calm' | 'smile' | 'determined';
  armL: number; armR: number; step?: number};
const SCENES: Scene[] = [
  {id: 'hook', title: [['JANGAN LANGSUNG'], ['BILANG'], ['CINTA!', 'CINTA!']], face: 'smile', armL: -38, armR: 38},
  {id: 'langkah1', title: [['TANDA 1', '1']], sub: 'JATUH CINTA PADA BAYANGAN', face: 'smile', armL: -18, armR: 128, step: 1},
  {id: 'langkah2', title: [['TANDA 2', '2']], sub: 'TAKUT KEHILANGAN', face: 'worried', armL: -24, armR: 62, step: 2},
  {id: 'langkah3', title: [['TANDA 3', '3']], sub: 'MENGABAIKAN TANDA BAHAYA', face: 'worried', armL: -78, armR: 78, step: 3},
  {id: 'langkah4', title: [['TANDA 4', '4']], sub: 'BAHAGIA TERGANTUNG BALASAN', face: 'worried', armL: -20, armR: 96, step: 4},
  {id: 'langkah5', title: [['TANDA 5', '5']], sub: 'BERUBAH DEMI DITERIMA', face: 'determined', armL: -52, armR: 52, step: 5},
  {id: 'langkah6', title: [['TANDA 6', '6']], sub: 'WAKTU MEMBUKTIKANNYA', face: 'calm', armL: -16, armR: 118, step: 6},
  {id: 'penutup', title: [['CINTA BUKAN SOAL'], ['JANTUNG BERDEBAR,', 'BERDEBAR,'], ['TAPI HATI YANG'], ['TENANG', 'TENANG']], face: 'smile', armL: -24, armR: 142},
];
const STARTS = SCENES.map((s) => SHOT_REAL[s.id] ?? 0);

// karaoke phrases: sentences chunked to <=6 words
type Phrase = {words: [string, number, number][]; s: number; e: number};
const PHRASES: Phrase[] = (() => {
  const out: Phrase[] = []; let cur: [string, number, number][] = [];
  const flush = () => { if (cur.length) { out.push({words: cur, s: cur[0][1], e: cur[cur.length - 1][2]}); cur = []; } };
  for (const w of WORDS_REAL) { cur.push(w); if (/[.?!]'?$/.test(w[0]) || cur.length >= 6) flush(); }
  flush(); return out;
})();

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = (t: number) => { t = cl(t); return t * t * (3 - 2 * t); };
const pop = (t: number) => { t = cl(t); const c = 1.70158; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const TitleLine: React.FC<{text: string; hl?: string; size: number; k: number}> = ({text, hl, size, k}) => {
  const parts = hl && text.includes(hl) ? text.split(hl) : [text];
  return (
    <div style={{fontFamily: FONT, fontWeight: 900, fontSize: size * k, lineHeight: 1.08, color: INK,
      letterSpacing: 0.5 * k, textAlign: 'center', whiteSpace: 'nowrap'}}>
      {parts.length === 2 ? <>{parts[0]}<span style={{color: YEL, WebkitTextStroke: `${2.2 * k}px ${INK}`, paintOrder: 'stroke fill'}}>{hl}</span>{parts[1]}</> : text}
    </div>
  );
};

const Figure: React.FC<{scene: Scene; prev: Scene; u: number; rt: number; local: number}> = ({scene, prev, u, rt, local}) => {
  const bob = Math.sin(rt * 2.2) * 4;
  const walk = scene.id === 'langkah5' ? Math.sin(rt * 7) : 0;
  const armL = lerp(prev.armL, scene.armL, u) + (scene.id === 'langkah5' ? walk * 26 : Math.sin(rt * 2.2 + 1) * 3);
  const armR = lerp(prev.armR, scene.armR, u) + (scene.id === 'langkah5' ? -walk * 26 : Math.sin(rt * 2.2) * 3)
    + (scene.id === 'penutup' ? Math.sin(rt * 6) * 10 : 0);
  const legL = scene.id === 'langkah5' ? walk * 30 : -15;
  const legR = scene.id === 'langkah5' ? -walk * 30 : 15;
  const cx = 262, headCy = 438 + bob, headR = 60;
  const shY = 512 + bob, hipY = 648 + bob;
  const limb = (x: number, y: number, angDeg: number, len: number) => {
    const a = (angDeg * Math.PI) / 180;
    return [x + Math.sin(a) * len, y + Math.cos(a) * len] as const;
  };
  const handL = limb(cx - 6, shY + 8, armL, 118), handR = limb(cx + 6, shY + 8, armR, 118);
  const footL = limb(cx - 20, hipY, legL, 122), footR = limb(cx + 20, hipY, legR, 122);
  const mouth = scene.face === 'worried' ? `M ${cx - 17} ${headCy + 34} Q ${cx} ${headCy + 22} ${cx + 17} ${headCy + 34}`
    : scene.face === 'determined' ? `M ${cx - 15} ${headCy + 30} L ${cx + 15} ${headCy + 30}`
    : `M ${cx - 18} ${headCy + 24} Q ${cx} ${headCy + 42} ${cx + 18} ${headCy + 24}`;
  const browY = headCy - 26;
  const brows = scene.face === 'worried' || scene.face === 'determined'
    ? <><path d={`M ${cx - 36} ${browY - 8} L ${cx - 12} ${browY + 3}`} /><path d={`M ${cx + 36} ${browY - 8} L ${cx + 12} ${browY + 3}`} /></>
    : <><path d={`M ${cx - 36} ${browY} Q ${cx - 24} ${browY - 7} ${cx - 12} ${browY}`} /><path d={`M ${cx + 12} ${browY} Q ${cx + 24} ${browY - 7} ${cx + 36} ${browY}`} /></>;
  const sw = 13;
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* legs */}
      <line x1={cx - 20} y1={hipY} x2={footL[0]} y2={footL[1]} stroke={INK} strokeWidth={sw} />
      <line x1={cx + 20} y1={hipY} x2={footR[0]} y2={footR[1]} stroke={INK} strokeWidth={sw} />
      <ellipse cx={footL[0] + 8} cy={footL[1] + 2} rx={19} ry={8} fill={ORG} stroke={INK} strokeWidth={4} />
      <ellipse cx={footR[0] + 8} cy={footR[1] + 2} rx={19} ry={8} fill={ORG} stroke={INK} strokeWidth={4} />
      {/* arms behind shirt */}
      <line x1={cx - 6} y1={shY + 8} x2={handL[0]} y2={handL[1]} stroke={INK} strokeWidth={sw} />
      <line x1={cx + 6} y1={shY + 8} x2={handR[0]} y2={handR[1]} stroke={INK} strokeWidth={sw} />
      <circle cx={handL[0]} cy={handL[1]} r={13} fill="#fff" stroke={INK} strokeWidth={5} />
      <circle cx={handR[0]} cy={handR[1]} r={13} fill="#fff" stroke={INK} strokeWidth={5} />
      {/* plain stick torso (no shirt, per Abdul) */}
      <line x1={cx} y1={shY - 6} x2={cx} y2={hipY} stroke={INK} strokeWidth={sw} />
      {/* head */}
      <circle cx={cx} cy={headCy} r={headR} fill="#fff" stroke={INK} strokeWidth={9} />
      <path d={`M ${cx - 44} ${headCy - 42} Q ${cx - 6} ${headCy - 72} ${cx + 30} ${headCy - 52} Q ${cx + 48} ${headCy - 44} ${cx + 52} ${headCy - 30} Q ${cx + 10} ${headCy - 52} ${cx - 30} ${headCy - 34} Q ${cx - 46} ${headCy - 28} ${cx - 44} ${headCy - 42} Z`} fill={INK} />
      <g stroke={INK} strokeWidth={6} fill="none">{brows}</g>
      <circle cx={cx - 24} cy={headCy - 2} r={6.5} fill={INK} />
      <circle cx={cx + 24} cy={headCy - 2} r={6.5} fill={INK} />
      <path d={mouth} stroke={INK} strokeWidth={6} fill="none" />
      {scene.face === 'worried' && <path d={`M ${cx + 60} ${headCy - 20} q 10 16 0 24 q -10 -8 0 -24`} fill={BLUE} stroke={INK} strokeWidth={3.5} />}
      <Props scene={scene} rt={rt} local={local} handR={handR} cx={cx} headCy={headCy} />
    </g>
  );
};

const Props: React.FC<{scene: Scene; rt: number; local: number; handR: readonly [number, number]; cx: number; headCy: number}> =
({scene, rt, local, handR, cx, headCy}) => {
  const appear = pop(local / 0.45);
  const g = (children: React.ReactNode) => (
    <g opacity={cl(local / 0.3)} transform={`translate(${cx} 470) scale(${0.7 + 0.3 * appear}) translate(${-cx} -470)`}>{children}</g>
  );
  switch (scene.id) {
    case 'hook': {
      const fl = Math.sin(rt * 2.6) * 6;
      return g(<>
        <circle cx={92} cy={392 + fl} r={30} fill="#fff" stroke={INK} strokeWidth={6} />
        <circle cx={128} cy={362 + fl} r={22} fill="#fff" stroke={INK} strokeWidth={6} />
        <path d={`M 104 ${404 + fl} c -26 -20 -34 -34 -22 -46 c 10 -10 22 -4 22 6 c 0 -10 12 -16 22 -6 c 12 12 4 26 -22 46 Z`} fill={RED} stroke={INK} strokeWidth={4} />
        <circle cx={448} cy={386 - fl} r={44} fill="#fff" stroke={INK} strokeWidth={7} />
        <line x1={448} y1={386 - fl} x2={448} y2={356 - fl} stroke={INK} strokeWidth={7} strokeLinecap="round" />
        <line x1={448} y1={386 - fl} x2={466} y2={398 - fl} stroke={RED} strokeWidth={7} strokeLinecap="round" />
        <text x={448} y={462 - fl} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={25} fill={INK}>02.00</text>
        <path d={`M 66 300 A 26 26 0 1 0 66 348 A 21 21 0 1 1 66 300 Z`} fill={YEL} stroke={INK} strokeWidth={4} />
        <g transform={`rotate(-8 96 620)`}>
          <rect x={62} y={556} width={68} height={124} rx={12} fill={INK} />
          <rect x={70} y={568} width={52} height={88} rx={6} fill="#fff" />
          <rect x={76} y={578} width={40} height={22} rx={9} fill={TEAL} />
          <text x={96} y={594} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={12} fill="#fff">halo?</text>
          <text x={112} y={616} textAnchor="end" fontFamily={FONT} fontWeight={900} fontSize={13} fill={BLUE}>✓✓</text>
          <circle cx={96} cy={668} r={5} fill="#fff" />
        </g>
      </>);
    }
    case 'langkah1':
      return g(<>
        <circle cx={cx + 118} cy={headCy - 92} r={34} fill={YEL} stroke={INK} strokeWidth={6} />
        <path d={`M ${cx + 106} ${headCy - 62} h 24 M ${cx + 109} ${headCy - 52} h 18`} stroke={INK} strokeWidth={7} strokeLinecap="round" />
        {[-50, 0, 50].map((a) => { const r = (a - 90) * Math.PI / 180;
          return <line key={a} x1={cx + 118 + Math.cos(r) * 46} y1={headCy - 92 + Math.sin(r) * 46}
            x2={cx + 118 + Math.cos(r) * 60} y2={headCy - 92 + Math.sin(r) * 60} stroke={ORG} strokeWidth={7} strokeLinecap="round" />; })}
        <g transform={`rotate(-7 108 560)`}>
          <rect x={38} y={532} width={142} height={54} rx={10} fill="#fff" stroke={INK} strokeWidth={6} />
          <text x={109} y={570} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={27} fill={INK}>PIKIRAN</text>
        </g>
      </>);
    case 'langkah2': {
      const scr = Math.sin(rt * 9) * 5;
      return g(<>
        <g transform="rotate(4 438 540)">
          <rect x={376} y={446} width={124} height={168} rx={8} fill="#fff" stroke={INK} strokeWidth={6} />
          {[0, 1, 2, 3].map((i) => <line key={i} x1={394} y1={486 + i * 32} x2={394 + (i === 3 ? 52 : 88)} y2={486 + i * 32} stroke={BLUE} strokeWidth={6} strokeLinecap="round" />)}
          <path d="M 394 458 l 10 10 l 18 -20" stroke={TEAL} strokeWidth={7} fill="none" strokeLinecap="round" />
        </g>
        <g transform={`translate(${handR[0] + scr} ${handR[1]}) rotate(38)`}>
          <rect x={-8} y={-64} width={16} height={58} fill={YEL} stroke={INK} strokeWidth={4} />
          <path d="M -8 -6 L 0 14 L 8 -6 Z" fill="#f2d5ae" stroke={INK} strokeWidth={4} />
          <path d="M -3 6 L 0 14 L 3 6 Z" fill={INK} />
        </g>
      </>);
    }
    case 'langkah3': {
      const tilt = Math.sin(rt * 1.8) * 6;
      return g(<g transform="translate(0 -18)">
        <line x1={cx} y1={330} x2={cx} y2={392} stroke={INK} strokeWidth={9} strokeLinecap="round" />
        <g transform={`rotate(${tilt} ${cx} 338)`}>
          <line x1={92} y1={338} x2={432} y2={338} stroke={INK} strokeWidth={9} strokeLinecap="round" />
          <line x1={110} y1={338} x2={78} y2={404} stroke={INK} strokeWidth={5} />
          <line x1={110} y1={338} x2={142} y2={404} stroke={INK} strokeWidth={5} />
          <path d="M 62 404 A 48 20 0 0 0 158 404 Z" fill={TEAL} stroke={INK} strokeWidth={5} />
          <line x1={414} y1={338} x2={382} y2={404} stroke={INK} strokeWidth={5} />
          <line x1={414} y1={338} x2={446} y2={404} stroke={INK} strokeWidth={5} />
          <path d="M 366 404 A 48 20 0 0 0 462 404 Z" fill={RED} stroke={INK} strokeWidth={5} />
        </g>
        <text x={110} y={308} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={31} fill={TEAL}>FAKTA</text>
        <text x={414} y={308} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={31} fill={RED}>TAKUT</text>
      </g>);
    }
    case 'langkah4': {
      const frac = cl(local / 4.4);
      const C = 2 * Math.PI * 52;
      return g(<>
        <circle cx={440} cy={452} r={62} fill="#fff" stroke={INK} strokeWidth={7} />
        <circle cx={440} cy={452} r={52} fill="none" stroke={TEAL} strokeWidth={11}
          strokeDasharray={`${C * frac} ${C}`} transform="rotate(-90 440 452)" strokeLinecap="round" />
        <text x={440} y={470} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={44} fill={INK}>15</text>
        <text x={440} y={540} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={24} fill={INK}>MENIT</text>
        <path d="M 84 420 a 30 30 0 0 1 60 0 l 8 26 h -76 Z" fill={YEL} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <circle cx={114} cy={458} r={9} fill={ORG} stroke={INK} strokeWidth={4} />
      </>);
    }
    case 'langkah5':
      return g(<>
        <circle cx={452} cy={352} r={34} fill={YEL} stroke={INK} strokeWidth={6} />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => { const r = a * Math.PI / 180;
          return <line key={a} x1={452 + Math.cos(r) * 46} y1={352 + Math.sin(r) * 46}
            x2={452 + Math.cos(r) * 60} y2={352 + Math.sin(r) * 60} stroke={ORG} strokeWidth={7} strokeLinecap="round" />; })}
        {[0, 1, 2].map((i) => <line key={i} x1={52} y1={520 + i * 44} x2={52 + 58 - i * 12} y2={520 + i * 44}
          stroke={TEAL} strokeWidth={8} strokeLinecap="round" opacity={0.45 + 0.25 * Math.sin(rt * 7 + i)} />)}
        <ellipse cx={120} cy={782} rx={17} ry={7} fill={INK} opacity={0.35} />
        <ellipse cx={404} cy={782} rx={17} ry={7} fill={INK} opacity={0.35} />
      </>);
    case 'langkah6':
      return g(<>
        <path d="M 356 772 h 52 v -42 h 52 v -42 h 52 v -42" fill="none" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
        <line x1={500} y1={646} x2={500} y2={560} stroke={INK} strokeWidth={7} strokeLinecap="round" />
        <path d={`M 500 560 q 26 ${6 + Math.sin(rt * 5) * 4} 46 2 l -8 20 q -20 6 -38 0 Z`} fill={ORG} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <circle cx={382} cy={706} r={17} fill={YEL} stroke={INK} strokeWidth={5} />
        <text x={382} y={715} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={21} fill={INK}>1</text>
      </>);
    case 'penutup':
      return g(<>
        <rect x={398} y={392} width={104} height={380} rx={8} fill="#c98d54" stroke={INK} strokeWidth={8} />
        <rect x={416} y={414} width={68} height={150} rx={6} fill="none" stroke={INK} strokeWidth={5} />
        <rect x={416} y={588} width={68} height={150} rx={6} fill="none" stroke={INK} strokeWidth={5} />
        <circle cx={420} cy={588} r={9} fill={YEL} stroke={INK} strokeWidth={4} />
        <g transform="rotate(-5 450 356)">
          <rect x={388} y={330} width={124} height={50} rx={10} fill="#fff" stroke={INK} strokeWidth={6} />
          <text x={450} y={366} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={29} fill={INK}>TAMU</text>
        </g>
      </>);
    default:
      return null;
  }
};

export const FlatScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const rt = frame / 30;
  const k = width / 540;
  let idx = 0;
  while (idx + 1 < SCENES.length && STARTS[idx + 1] <= rt) idx++;
  const scene = SCENES[idx], prev = SCENES[Math.max(0, idx - 1)];
  const local = rt - STARTS[idx];
  const u = ease(local / 0.45);
  const phrase = PHRASES.find((p) => rt >= p.s - 0.05 && rt <= p.e + 0.25) ?? PHRASES[PHRASES.length - 1];
  const titleSize = scene.id === 'hook' || scene.id === 'penutup' ? 47 : 62;
  const titleScale = 0.82 + 0.18 * pop(local / 0.4);
  const endFade = rt > END_REAL - 0.5 ? cl((END_REAL - rt) / 0.5) : 1;
  return (
    <AbsoluteFill style={{backgroundColor: PAPER, overflow: 'hidden', opacity: endFade}}>
      {/* paper texture */}
      <svg width={width} height={height} style={{position: 'absolute', inset: 0}}>
        <defs>
          <pattern id="paper" width={46 * k} height={46 * k} patternUnits="userSpaceOnUse">
            <circle cx={8 * k} cy={12 * k} r={1.6 * k} fill="#e2d5b8" />
            <circle cx={32 * k} cy={34 * k} r={1.3 * k} fill="#e8dcC2" />
            <circle cx={22 * k} cy={6 * k} r={1.1 * k} fill="#ded0ae" />
          </pattern>
          <radialGradient id="vig" cx="50%" cy="42%" r="78%">
            <stop offset="62%" stopColor="#000" stopOpacity="0" />
            <stop offset="100%" stopColor="#8a6d3b" stopOpacity="0.16" />
          </radialGradient>
        </defs>
        <rect width={width} height={height} fill="url(#paper)" />
        <rect width={width} height={height} fill="url(#vig)" />
      </svg>
      {/* logo pill */}
      <div style={{position: 'absolute', top: 30 * k, left: '50%', transform: 'translateX(-50%)',
        background: '#fff', border: `${3.5 * k}px solid ${INK}`, borderRadius: 999,
        padding: `${7 * k}px ${20 * k}px`, display: 'flex', alignItems: 'center', gap: 9 * k,
        boxShadow: `0 ${4 * k}px 0 rgba(25,25,25,.18)`}}>
        <svg width={24 * k} height={24 * k} viewBox="0 0 24 24">
          <path d="M17 3 A9.5 9.5 0 1 0 17 21 A7.5 7.5 0 1 1 17 3 Z" fill={ORG} />
        </svg>
        <span style={{fontFamily: FONT, fontWeight: 900, fontSize: 23 * k, letterSpacing: 2.5 * k, color: INK, whiteSpace: 'nowrap'}}>RUANG GELAP</span>
      </div>
      {/* scene title */}
      <div style={{position: 'absolute', top: (scene.sub ? 118 : 104) * k, left: 0, right: 0,
        transform: `scale(${titleScale})`, opacity: cl(local / 0.22)}}>
        {scene.title.map(([text, hl], i) => <TitleLine key={i} text={text} hl={hl} size={titleSize} k={k} />)}
        {scene.sub && (
          <div style={{marginTop: 10 * k, textAlign: 'center'}}>
            <span style={{fontFamily: FONT, fontWeight: 900, fontSize: (scene.sub.length > 24 ? 27 : 35) * k, color: '#fff', background: INK,
              padding: `${5 * k}px ${18 * k}px`, borderRadius: 12 * k, letterSpacing: 0.5 * k}}>{scene.sub}</span>
          </div>
        )}
      </div>
      {/* figure + props */}
      <svg viewBox="0 0 540 960" width={width} height={height} style={{position: 'absolute', inset: 0}}>
        <line x1={36} y1={684} x2={504} y2={684} stroke={INK} strokeWidth={7} strokeLinecap="round" opacity={0.85} />
        {[70, 150, 420, 486].map((x) => <line key={x} x1={x} y1={700} x2={x + 34} y2={700} stroke={INK} strokeWidth={5} strokeLinecap="round" opacity={0.3} />)}
        <g transform="translate(270 512) scale(0.76) translate(-270 -560)">
          <Figure scene={scene} prev={prev} u={u} rt={rt} local={local} />
        </g>
      </svg>
      {/* karaoke subtitle ~62% */}
      <div style={{position: 'absolute', top: height * 0.735, left: 24 * k, right: 24 * k, textAlign: 'center',
        fontFamily: FONT, fontWeight: 900, fontSize: 33 * k, lineHeight: 1.25}}>
        {phrase.words.map(([w, s, e], i) => {
          const active = rt >= s && rt < e + 0.06;
          const done = rt >= e + 0.06;
          return (
            <span key={i} style={{color: active ? YEL : '#fff',
              WebkitTextStroke: `${2.4 * k}px ${INK}`, paintOrder: 'stroke fill',
              textShadow: `0 ${3 * k}px ${6 * k}px rgba(25,25,25,.45)`, opacity: done || active ? 1 : 0.92}}>
              {w}{i < phrase.words.length - 1 ? ' ' : ''}
            </span>
          );
        })}
      </div>
      {/* step progress dots */}
      {scene.step && (
        <div style={{position: 'absolute', bottom: 44 * k, left: 0, right: 0, display: 'flex',
          justifyContent: 'center', gap: 14 * k}}>
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} style={{width: (n === scene.step ? 34 : 16) * k, height: 16 * k, borderRadius: 999,
              background: n <= (scene.step ?? 0) ? ORG : '#fff', border: `${3 * k}px solid ${INK}`}} />
          ))}
        </div>
      )}
    </AbsoluteFill>
  );
};
