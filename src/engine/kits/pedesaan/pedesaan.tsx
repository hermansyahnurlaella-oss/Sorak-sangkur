// Pedesaan kit: a cool, calm, safe Indonesian village backdrop for the Udin series.
// Layered set behind the hero (people stand around z=7.2, story boards at z=6.55, camera looks
// toward -z): dirt path + bamboo fences in front, rice paddies and a small river mid-ground,
// stilt village houses and shade trees, terraced sawah steps, green hills, blue mountains and a
// soft painted sky far behind. Night moods (night-fire) recolour the sky/stars in post, so the
// same set reads as a quiet starry village at night; warm window/lantern glows keep it cosy.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';

export type PedesaanTod = 'day' | 'golden' | 'night';

// shared toon materials (one per colour, built once)
const MATS = new Map<string, THREE.Material>();
const mat = (col: string) => {
  let m = MATS.get(col);
  if (!m) { m = lookToon({color: col}); MATS.set(col, m); }
  return m;
};
const basic = (col: string, opacity = 1) => {
  const k = col + '/' + opacity;
  let m = MATS.get(k);
  if (!m) {
    m = new THREE.MeshBasicMaterial({color: col, transparent: opacity < 1, opacity, fog: opacity >= 1});
    MATS.set(k, m);
  }
  return m;
};

type V3 = [number, number, number];
const B: React.FC<{p: V3; s: V3; c: string; r?: V3; sh?: boolean}> = ({p, s, c, r, sh = true}) => (
  <mesh position={p} rotation={r} material={mat(c)} castShadow={sh} receiveShadow>
    <boxGeometry args={s} />
  </mesh>
);
const Sph: React.FC<{p: V3; s: V3; c: string; sh?: boolean}> = ({p, s, c, sh = true}) => (
  <mesh position={p} scale={s} material={mat(c)} castShadow={sh} receiveShadow>
    <sphereGeometry args={[1, 14, 10]} />
  </mesh>
);
const Cyl: React.FC<{p: V3; s: V3; c: string; r?: V3; sh?: boolean; seg?: number}> = ({p, s, c, r, sh = true, seg = 10}) => (
  <mesh position={p} rotation={r} scale={s} material={mat(c)} castShadow={sh} receiveShadow>
    <cylinderGeometry args={[1, 1, 1, seg]} />
  </mesh>
);
// tapered trunk / cone-ish solid: radiusTop = k * radiusBottom
const Tap: React.FC<{p: V3; s: V3; c: string; k?: number; r?: V3; sh?: boolean}> = ({p, s, c, k = 0.6, r, sh = true}) => (
  <mesh position={p} rotation={r} scale={s} material={mat(c)} castShadow={sh} receiveShadow>
    <cylinderGeometry args={[k, 1, 1, 10]} />
  </mesh>
);

// deterministic scatter (no per-frame random: skill rule)
const rnd = (seed: number) => { let s = seed; return () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647); };

// ---- painted sky: fresh blue gradient + soft clouds (post recolors it at night / golden) ----
function skyTexture() {
  const c = document.createElement('canvas'); c.width = 2048; c.height = 512;
  const g = c.getContext('2d')!, r = rnd(17);
  const gr = g.createLinearGradient(0, 0, 0, 512);
  gr.addColorStop(0, '#4f9fd8'); gr.addColorStop(0.45, '#8fcbe8');
  gr.addColorStop(0.78, '#cfe9dd'); gr.addColorStop(1, '#eef3d8');
  g.fillStyle = gr; g.fillRect(0, 0, 2048, 512);
  for (let i = 0; i < 26; i++) {
    const x = r() * 2048, y = 36 + r() * 210, s = 0.55 + r() * 1.15;
    g.fillStyle = 'rgba(255,255,255,0.92)';
    for (let k = 0; k < 6; k++) {
      g.beginPath();
      g.ellipse(x + k * 36 * s, y - Math.sin((k / 5) * Math.PI) * 20 * s, 46 * s, 25 * s, 0, 0, 7);
      g.fill();
    }
    g.fillStyle = 'rgba(170,205,225,0.55)';
    g.fillRect(x - 42 * s, y + 10 * s, 250 * s, 9 * s);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.repeat.set(2, 1);
  return t;
}

// ---- one village house on stilts: cream walls, tiled prism roof, warm windows, porch ----
const House: React.FC<{p: V3; s?: number; ry?: number; wall?: string; roof?: string; lit?: boolean}> =
  ({p, s = 1, ry = 0, wall = '#f3e5c3', roof = '#a8522f', lit = true}) => (
    <group position={p} rotation={[0, ry, 0]} scale={[s, s, s]}>
      {/* stilts */}
      {[[-1.15, -0.85], [1.15, -0.85], [-1.15, 0.85], [1.15, 0.85]].map(([x, z], i) => (
        <B key={i} p={[x, 0.35, z]} s={[0.16, 0.7, 0.16]} c="#6b4a2c" />
      ))}
      {/* walls + trim band (offset faces, no coplanar z-fighting) */}
      <B p={[0, 1.55, 0]} s={[2.9, 1.75, 2.2]} c={wall} />
      <B p={[0, 0.78, 0]} s={[3.0, 0.22, 2.3]} c="#8a6844" />
      <B p={[0, 2.38, 0]} s={[3.02, 0.14, 2.32]} c="#7a5a38" />
      {/* roof: two sloped slabs + ridge + gable triangles (cones squashed) */}
      <B p={[-0.92, 3.02, 0]} s={[2.25, 0.13, 2.85]} c={roof} r={[0, 0, 0.62]} />
      <B p={[0.92, 3.02, 0]} s={[2.25, 0.13, 2.85]} c={roof} r={[0, 0, -0.62]} />
      <Cyl p={[0, 3.62, 0]} s={[0.13, 2.9, 0.13]} c="#7c3c20" r={[Math.PI / 2, 0, 0]} />
      {[-1.12, 1.12].map((z, i) => (
        <mesh key={i} position={[0, 2.95, z]} rotation={[0, i ? Math.PI : 0, 0]} scale={[1.45, 0.62, 0.08]}
          material={mat(wall)} castShadow receiveShadow>
          <cylinderGeometry args={[0.02, 1, 1, 3]} />
        </mesh>
      ))}
      {/* door + windows (warm glow reads cosy at night) */}
      <B p={[-0.72, 1.42, 1.12]} s={[0.62, 1.3, 0.06]} c="#5f4028" />
      <Sph p={[-0.48, 1.42, 1.17]} s={[0.045, 0.045, 0.045]} c="#e9b64a" sh={false} />
      {[0.55, 1.12].map((x, i) => (
        <group key={i}>
          <B p={[x, 1.72, 1.12]} s={[0.52, 0.62, 0.06]} c="#6b4a2c" />
          <mesh position={[x, 1.72, 1.16]} material={basic(lit ? '#ffd98a' : '#9fc4d8')}>
            <planeGeometry args={[0.42, 0.52]} />
          </mesh>
          <B p={[x, 1.72, 1.18]} s={[0.045, 0.52, 0.02]} c="#6b4a2c" sh={false} />
          <B p={[x, 1.72, 1.18]} s={[0.42, 0.045, 0.02]} c="#6b4a2c" sh={false} />
        </group>
      ))}
      {/* porch steps */}
      <B p={[-0.72, 0.52, 1.45]} s={[0.9, 0.14, 0.5]} c="#9a7648" />
      <B p={[-0.72, 0.28, 1.72]} s={[0.9, 0.14, 0.5]} c="#8a6844" />
      <B p={[-0.72, 0.08, 1.98]} s={[0.9, 0.12, 0.45]} c="#7a5a38" />
    </group>
  );

// ---- shade tree: tapered trunk, layered canopy blobs, a few fruit dots ----
const Tree: React.FC<{p: V3; s?: number; tone?: number}> = ({p, s = 1, tone = 0}) => {
  const greens = ['#3e7d3a', '#4c8f42', '#5da34c', '#35703c'];
  const g = (i: number) => greens[(i + tone) % greens.length];
  return (
    <group position={p} scale={[s, s, s]}>
      <Tap p={[0, 1.05, 0]} s={[0.17, 2.1, 0.17]} c="#6b4a2c" k={0.55} />
      <Tap p={[-0.42, 2.05, 0]} s={[0.09, 1.1, 0.09]} c="#6b4a2c" k={0.5} r={[0, 0, 0.55]} />
      <Tap p={[0.45, 2.15, 0.1]} s={[0.09, 1.15, 0.09]} c="#75522f" k={0.5} r={[0.15, 0, -0.55]} />
      <Sph p={[0, 3.05, 0]} s={[1.35, 1.0, 1.15]} c={g(0)} />
      <Sph p={[-0.95, 2.6, 0.25]} s={[0.85, 0.68, 0.75]} c={g(1)} />
      <Sph p={[0.95, 2.7, -0.2]} s={[0.9, 0.72, 0.8]} c={g(2)} />
      <Sph p={[0.15, 3.65, 0.3]} s={[0.8, 0.6, 0.7]} c={g(3)} />
      <Sph p={[-0.35, 2.45, 0.75]} s={[0.62, 0.5, 0.55]} c={g(2)} />
      {[[-0.7, 2.5, 0.85], [0.55, 2.9, 0.8], [0.1, 3.3, 0.95], [-1.15, 2.85, 0.5]].map((q, i) => (
        <Sph key={i} p={q as V3} s={[0.07, 0.07, 0.07]} c="#e8833a" sh={false} />
      ))}
    </group>
  );
};

// ---- bamboo fence run along z at fixed x (posts + two rails, slight lean variety) ----
const Fence: React.FC<{x: number; z0: number; z1: number}> = ({x, z0, z1}) => {
  const posts: number[] = [];
  for (let z = z0; z >= z1; z -= 0.85) posts.push(z);
  return (
    <group>
      {posts.map((z, i) => (
        <Cyl key={i} p={[x, 0.42, z]} s={[0.045, 0.84, 0.045]} c={i % 2 ? '#b8a468' : '#c9b578'}
          r={[0, 0, (i % 3 - 1) * 0.03]} />
      ))}
      {[0.62, 0.3].map((y, i) => (
        <Cyl key={i} p={[x, y, (z0 + z1) / 2]} s={[0.032, Math.abs(z0 - z1), 0.032]} c="#a8935c"
          r={[Math.PI / 2, 0, 0]} />
      ))}
    </group>
  );
};

// ---- rice terrace steps: stacked platforms rising away, alternating greens + water sheen ----
const Terraces: React.FC<{side: 1 | -1}> = ({side}) => {
  const greens = ['#6db356', '#7fc25e', '#5da34c', '#8fca68', '#69b455', '#7ab85a'];
  const steps = 6;
  return (
    <group>
      {Array.from({length: steps}, (_, i) => {
        const z = -5.5 - i * 3.1;                 // front edge recedes
        const y = 0.32 + i * 0.42;                // each step higher
        const xIn = side * (2.6 + i * 0.55);      // inner edge walks outward (vista stays open)
        const w = 26;
        const cx = xIn + side * (w / 2);
        return (
          <group key={i}>
            <B p={[cx, y / 2 - 0.06, z - 1.55]} s={[w, y + 0.12, 3.1]} c={greens[i % greens.length]} sh={false} />
            {/* bund lip along the front edge */}
            <B p={[cx, y + 0.05, z - 0.07]} s={[w, 0.14, 0.16]} c="#4c8f42" sh={false} />
            {/* paddy water sheen strips on some steps */}
            {i % 2 === 0 && (
              <mesh position={[cx, y + 0.015, z - 1.7]} rotation={[-Math.PI / 2, 0, 0]}
                material={basic('#bfe3e0', 0.55)} receiveShadow>
                <planeGeometry args={[w * 0.92, 1.15]} />
              </mesh>
            )}
            {/* seedling rows: short darker dashes */}
            {[-0.9, -2.3].map((dz, j) => (
              <B key={j} p={[cx, y + 0.03, z + dz]} s={[w * 0.94, 0.05, 0.09]} c="#4c8f42" sh={false} />
            ))}
          </group>
        );
      })}
    </group>
  );
};

export const Pedesaan: React.FC<{tod?: PedesaanTod; f?: number}> = ({tod = 'day', f = 0}) => {
  const sky = useMemo(() => skyTexture(), []);
  const drift = ((f / 30) * 0.12) % 14;           // slow cloud drift, loops over the vista width
  const night = tod === 'night';
  const tufts = useMemo(() => {
    const r = rnd(41), out: {p: V3; s: number; c: string}[] = [];
    for (let i = 0; i < 70; i++) {
      const side = r() < 0.5 ? -1 : 1;
      const x = side * (2.1 + r() * 7.5), z = 8.5 - r() * 15;
      if (Math.abs(x) < 2.05) continue;           // keep the path clear
      out.push({p: [x, 0.09, z], s: 0.1 + r() * 0.13, c: ['#4c8f42', '#5da34c', '#6db356'][i % 3]});
    }
    return out;
  }, []);
  const flowers = useMemo(() => {
    const r = rnd(97), out: {p: V3; c: string}[] = [];
    for (let i = 0; i < 26; i++) {
      const side = r() < 0.5 ? -1 : 1;
      out.push({p: [side * (2.15 + r() * 2.6), 0.14, 8 - r() * 11], c: ['#e8833a', '#e58aa5', '#f2d24a', '#f6f0e0'][i % 4]});
    }
    return out;
  }, []);

  return (
    <group>
      {/* sky dome + cap */}
      <mesh position={[0, 52, -10]} material={new THREE.MeshBasicMaterial({map: sky, side: THREE.BackSide, fog: false})}>
        <cylinderGeometry args={[175, 175, 140, 40, 1, true]} />
      </mesh>
      <mesh position={[0, 120, -10]} rotation={[Math.PI / 2, 0, 0]}
        material={basic('#7ec2e4')} >
        <circleGeometry args={[175, 32]} />
      </mesh>

      {/* far blue mountains with misty caps */}
      {([[-38, -72, 30, 17], [-14, -80, 38, 22], [12, -76, 34, 19], [36, -70, 28, 15], [0, -88, 46, 25]] as const).map(([x, z, w, h], i) => (
        <group key={i}>
          <mesh position={[x, h / 2 - 1.5, z]} scale={[w / 2, h, w / 3.4]}
            material={mat(['#6d97b5', '#5b84a8', '#7aa3c0', '#6490ae', '#547ca0'][i])}>
            <coneGeometry args={[1, 1, 7]} />
          </mesh>
          <mesh position={[x, h - 1.5 - h * 0.09, z]} scale={[w * 0.09, h * 0.2, w * 0.055]}
            material={mat('#e8f0ec')}>
            <coneGeometry args={[1, 1, 7]} />
          </mesh>
        </group>
      ))}
      {/* mist band at the mountain feet */}
      <mesh position={[0, 3.4, -58]} material={basic('#e6f0e8', night ? 0.1 : 0.32)}>
        <planeGeometry args={[150, 5.5]} />
      </mesh>

      {/* rolling green hills mid-distance */}
      {([[-24, -34, 17, 5.5], [22, -36, 19, 6.5], [-4, -42, 24, 7.5], [38, -28, 13, 4.5], [-40, -27, 14, 4.8]] as const).map(([x, z, w, h], i) => (
        <Sph key={i} p={[x, -h * 0.35, z]} s={[w, h, w * 0.55]} c={['#5da34c', '#549a48', '#67ad52', '#5da34c', '#4c8f42'][i]} sh={false} />
      ))}

      {/* meadow ground to the horizon */}
      <B p={[0, -0.09, -26]} s={[190, 0.14, 120]} c="#74b95c" sh={false} />
      <B p={[0, -0.045, 4]} s={[46, 0.05, 26]} c="#7fc25e" sh={false} />

      {/* terraced sawah both sides */}
      <Terraces side={-1} />
      <Terraces side={1} />

      {/* near paddy patches flanking the path (water + bunds) */}
      {([-1, 1] as const).map((side) => (
        <group key={side}>
          <B p={[side * 4.6, 0.03, 3.4]} s={[4.6, 0.1, 5.6]} c="#69b455" sh={false} />
          <mesh position={[side * 4.6, 0.09, 3.4]} rotation={[-Math.PI / 2, 0, 0]}
            material={basic('#a8dcd8', 0.6)} receiveShadow>
            <planeGeometry args={[4.1, 5.0]} />
          </mesh>
          {[0.75, 3.4, 6.05].map((z, i) => (
            <B key={i} p={[side * 4.6, 0.1, z]} s={[4.6, 0.12, 0.18]} c="#4c8f42" sh={false} />
          ))}
          {[2.5, 6.7].map((dx, i) => (
            <B key={i} p={[side * dx, 0.1, 3.4]} s={[0.18, 0.12, 5.6]} c="#4c8f42" sh={false} />
          ))}
        </group>
      ))}

      {/* small river curving in from the right, under a tiny bamboo bridge */}
      <mesh position={[7.6, 0.045, -3]} rotation={[-Math.PI / 2, 0, 0.32]}
        material={basic('#8fc8dc', 0.85)} receiveShadow>
        <planeGeometry args={[1.7, 30]} />
      </mesh>
      {[-8, -4.5, -1, 2.5].map((z, i) => (
        <mesh key={i} position={[7.6 - (z + 3) * 0.33, 0.06, z]} rotation={[-Math.PI / 2, 0, 0.32]}
          material={basic('#eaf6f4', 0.75)}>
          <planeGeometry args={[0.9, 0.16]} />
        </mesh>
      ))}
      <group position={[8.55, 0, 0.6]} rotation={[0, 0.32, 0]}>
        {[-0.75, -0.45, -0.15, 0.15, 0.45, 0.75].map((x, i) => (
          <Cyl key={i} p={[x, 0.22 + Math.cos(x * 1.4) * 0.1, 0]} s={[0.09, 1.5, 0.09]} c="#b8a468"
            r={[Math.PI / 2, 0, 0]} />
        ))}
        {[-0.62, 0.62].map((z, i) => (
          <Cyl key={i} p={[0, 0.62, z]} s={[0.035, 1.9, 0.035]} c="#a8935c" r={[0, 0, Math.PI / 2]} />
        ))}
      </group>

      {/* dirt path the hero stands on + stepping stones */}
      <B p={[0, 0.012, 1.5]} s={[3.4, 0.05, 19]} c="#d3b787" sh={false} />
      <B p={[0, 0.02, 1.5]} s={[2.7, 0.035, 19]} c="#dfc69c" sh={false} />
      {[[0.5, 8.9], [-0.45, 6.1], [0.35, 3.4], [-0.4, 0.6], [0.3, -2.2], [-0.3, -4.8]].map(([x, z], i) => (
        <Cyl key={i} p={[x, 0.045, z]} s={[0.34, 0.035, 0.27]} c="#bfae8e" sh={false} />
      ))}

      {/* bamboo fences along the path (behind the boards, clear of the hero) */}
      <Fence x={-1.95} z0={5.6} z1={-3.4} />
      <Fence x={1.95} z0={5.6} z1={-3.4} />

      {/* village houses */}
      <House p={[-6.4, 0, -1.6]} s={1.05} ry={0.22} />
      <House p={[6.9, 0, -5.2]} s={0.95} ry={-0.3} wall="#f6ecd2" roof="#8a5a34" />
      <House p={[-10.5, 0, -10]} s={0.8} ry={0.4} wall="#eef0da" roof="#7c4a2a" />
      <House p={[11.5, 0, -12]} s={0.75} ry={-0.45} wall="#f3e5c3" roof="#a8522f" />

      {/* shade trees framing the hero (canopies high, centre stays open) */}
      <Tree p={[-3.55, 0, 3.2]} s={1.12} tone={0} />
      <Tree p={[3.75, 0, 1.4]} s={1.0} tone={1} />
      <Tree p={[-5.6, 0, -6.5]} s={0.9} tone={2} />
      <Tree p={[5.4, 0, -9.5]} s={1.05} tone={3} />
      <Tree p={[-13, 0, -16]} s={1.25} tone={1} />
      <Tree p={[14, 0, -18]} s={1.35} tone={0} />
      <Tree p={[-2.9, 0, -13.5]} s={0.8} tone={2} />

      {/* bushes + grass tufts + flowers */}
      {[[-2.6, 5.9], [2.7, 6.4], [-4.4, -3.8], [4.6, -6.8], [-7.8, 1.8], [8.2, -1.5]].map(([x, z], i) => (
        <group key={i}>
          <Sph p={[x, 0.34, z]} s={[0.55, 0.42, 0.5]} c={i % 2 ? '#4c8f42' : '#5da34c'} />
          <Sph p={[x + 0.4, 0.26, z + 0.25]} s={[0.38, 0.3, 0.36]} c="#69b455" />
        </group>
      ))}
      {tufts.map((t, i) => (
        <mesh key={i} position={t.p} scale={[t.s, t.s * 2.1, t.s]} material={mat(t.c)}>
          <coneGeometry args={[1, 1, 6]} />
        </mesh>
      ))}
      {flowers.map((fl, i) => (
        <Sph key={i} p={fl.p} s={[0.055, 0.055, 0.055]} c={fl.c} sh={false} />
      ))}

      {/* warm path lanterns (cosy at night, tiny by day) */}
      {[[-1.95, 5.6], [1.95, 3.8], [-1.95, 1.2], [1.95, -1.4]].map(([x, z], i) => (
        <group key={i}>
          <Cyl p={[x, 0.55, z]} s={[0.035, 1.1, 0.035]} c="#6b4a2c" />
          <mesh position={[x, 1.18, z]} material={basic(night ? '#ffca7a' : '#f6e3b0')}>
            <sphereGeometry args={[0.11, 12, 10]} />
          </mesh>
          <Tap p={[x, 1.34, z]} s={[0.17, 0.12, 0.17]} c="#7c4a2a" k={0.25} />
        </group>
      ))}

      {/* soft drifting clouds + distant birds (day/golden only) */}
      {!night && (
        <group position={[drift - 7, 0, 0]}>
          {[[-11, 10.5, -34], [2, 12, -40], [13, 9.8, -32], [-4, 13.5, -46]].map(([x, y, z], i) => (
            <group key={i} position={[x, y, z]}>
              <Sph p={[0, 0, 0]} s={[2.6, 0.85, 1.2]} c="#ffffff" sh={false} />
              <Sph p={[-1.7, -0.18, 0.2]} s={[1.7, 0.62, 1.0]} c="#f2f8fa" sh={false} />
              <Sph p={[1.8, -0.15, -0.15]} s={[1.85, 0.68, 1.05]} c="#ffffff" sh={false} />
              <Sph p={[0.4, 0.5, 0]} s={[1.6, 0.7, 1.0]} c="#ffffff" sh={false} />
            </group>
          ))}
        </group>
      )}
      {!night && [[-6, 8.6, -28], [-4.6, 9.2, -30], [7.5, 9.4, -31]].map(([x, y, z], i) => (
        <group key={i} position={[x + drift * 0.4, y, z]}>
          <B p={[-0.22, 0, 0]} s={[0.5, 0.045, 0.09]} c="#33506a" r={[0, 0, 0.42]} sh={false} />
          <B p={[0.22, 0, 0]} s={[0.5, 0.045, 0.09]} c="#33506a" r={[0, 0, -0.42]} sh={false} />
        </group>
      ))}
    </group>
  );
};

// solids for the gate checkers: [x0,x1,y0,y1,z0,z1,name] — houses, tree trunks, fences, bridge.
// All clear of the hero lane (|x| < 1.9, z 6.4..7.6) and the story boards.
export type PedesaanBox = [number, number, number, number, number, number, string];
export function pedesaanSolids(): PedesaanBox[] {
  return [
    [-8.1, -4.7, 0, 3.9, -3.2, 0.1, 'rumah desa kiri'],
    [5.4, 8.4, 0, 3.6, -6.6, -3.8, 'rumah desa kanan'],
    [-12, -9, 0, 3.1, -11.2, -8.8, 'rumah desa jauh kiri'],
    [10.2, 12.8, 0, 2.9, -13.1, -10.9, 'rumah desa jauh kanan'],
    [-3.85, -3.25, 0, 2.4, 2.9, 3.5, 'batang pohon kiri'],
    [3.45, 4.05, 0, 2.2, 1.1, 1.7, 'batang pohon kanan'],
    [-5.9, -5.3, 0, 2.0, -6.8, -6.2, 'batang pohon tengah kiri'],
    [5.1, 5.7, 0, 2.3, -9.8, -9.2, 'batang pohon tengah kanan'],
    [-2.08, -1.82, 0, 0.9, -3.4, 5.6, 'pagar bambu kiri'],
    [1.82, 2.08, 0, 0.9, -3.4, 5.6, 'pagar bambu kanan'],
    [7.6, 9.5, 0, 0.8, -0.3, 1.5, 'jembatan bambu'],
  ];
}
