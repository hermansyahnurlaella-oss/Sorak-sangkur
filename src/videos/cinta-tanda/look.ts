// OVERTHINKING-LANGKAH look: flat cream-paper listicle; all styling lives in set.tsx
// FlatScene. These exports only satisfy engine modules that read '@story/look'.
import type {Tod} from '../../engine/look/look';
import type {MoodKey} from '../../engine/look/moods';
export const TOD: [number, Tod][] = [[0, 'day']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
export const MOOD = (_f: number) => 0;
export const MOODS: MoodKey[] = [];
export const FX: never[] = [];
export const TRANSITIONS: never[] = [];
export const CAPTIONS = [{from: 0, to: 999, y: 0.74}];
export const CAPTION_STYLE = {proper: ['udin'], size: 66, stroke: 9, weight: 800, font: '"Arial Black", sans-serif', shadow: 4, shadowA: 0.5};
export const KEYS: never[] = [];
export const LOOK_DEBUG = false;
