// MENUNDA look: grey hook -> day scroll/brain -> grey fear -> brighter solution -> golden ending.
import type {Tod} from '../../engine/look/look';
import {rgb, type MoodKey, type MoodName, type MoodState} from '../../engine/look/moods';
export const TOD: [number, Tod][] = [[0, 'day'], [999, 'golden']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
export const MOOD = (_f: number) => 0;
const mk = (at: string, mood: MoodName, o: Partial<MoodState> = {}, blend = 0): MoodKey =>
  ({at, mood, o, blend, scene: {sunAzWorld: mood === 'golden' ? -50 : 30}} as MoodKey);
export const MOODS: MoodKey[] = [
  mk('hook', 'day', {fogD: 0.004, fogH: 0.03, sat: 0.85, fogCol: rgb('#b8b8c4'), skyTop: rgb('#8a90a8'), skyHor: rgb('#c8c4c4'), sunI: 1.7}),
  mk('scroll', 'day', {fogD: 0.002, fogH: 0.05}),
  mk('otak', 'day', {fogD: 0.002, fogH: 0.05}),
  mk('takut', 'day', {fogD: 0.004, fogH: 0.03, sat: 0.82, fogCol: rgb('#b8b8c4'), skyTop: rgb('#8a90a8'), skyHor: rgb('#c8c4c4'), sunI: 1.6}),
  mk('solusi', 'day', {fogD: 0.0015, fogH: 0.05, sat: 1.08}),
  mk('selesai', 'golden', {fogD: 0.0012, fogH: 0.04, sat: 1.12}),
];
export const FX: never[] = [];
export const TRANSITIONS = [
  {at: 'scroll', kind: 'cut' as const},
  {at: 'otak', kind: 'cut' as const},
  {at: 'takut', kind: 'cut' as const},
  {at: 'solusi', kind: 'cut' as const},
  {at: 'selesai', kind: 'dissolve' as const, frames: 10},
];
export const CAPTIONS = [{from: 0, to: 999, y: 0.72}];
export const CAPTION_STYLE = {proper: ['udin'], size: 66, stroke: 9, weight: 800, font: '"Arial Rounded MT Bold", "Arial Black", sans-serif', shadow: 4, shadowA: 0.5};
export const WATERMARK = 'RUANG GELAP';   // channel watermark, top-left (engine render overlay)
export const KEYS: never[] = [];
export const LOOK_DEBUG = false;
