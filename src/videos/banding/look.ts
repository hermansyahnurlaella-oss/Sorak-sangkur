// BANDING look (pedesaan): calm village day, golden bab/kesimpulan ending.
import type {Tod} from '../../engine/look/look';
import {rgb, type MoodKey, type MoodName, type MoodState} from '../../engine/look/moods';
export const TOD: [number, Tod][] = [[0, 'day'], [999, 'golden']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
export const MOOD = (_f: number) => 0;
const mk = (at: string, mood: MoodName, o: Partial<MoodState> = {}, blend = 0): MoodKey =>
  ({at, mood, o, blend, scene: {sunAzWorld: mood === 'golden' ? -50 : 30}} as MoodKey);
const day = {fogD: 0.0026, fogH: 0.04, sat: 0.95, fogCol: rgb('#c9d8cf'), skyTop: rgb('#6d9fc4'), skyHor: rgb('#e8ecd2'), sunI: 2.0};
export const MOODS: MoodKey[] = [
  mk('hook', 'day', day),
  mk('lihat', 'day', day),
  mk('penggaris', 'day', day),
  mk('ikan', 'day', day),
  mk('bab', 'golden', {fogD: 0.002, fogH: 0.05, sat: 1.08}),
  mk('kesimpulan', 'golden', {fogD: 0.002, fogH: 0.05, sat: 1.08}),
];
export const FX: never[] = [];
export const TRANSITIONS = [
  {at: 'lihat', kind: 'cut' as const},
  {at: 'penggaris', kind: 'dissolve' as const, frames: 10},
  {at: 'ikan', kind: 'cut' as const},
  {at: 'bab', kind: 'dissolve' as const, frames: 10},
  {at: 'kesimpulan', kind: 'dissolve' as const, frames: 10},
];
export const CAPTIONS = [{from: 0, to: 999, y: 0.72}];
export const CAPTION_STYLE = {proper: ['udin'], size: 66, stroke: 9, weight: 800, font: '"Arial Rounded MT Bold", "Arial Black", sans-serif', shadow: 4, shadowA: 0.5};
export const WATERMARK = 'RUANG GELAP';
export const KEYS: never[] = [];
export const LOOK_DEBUG = false;
