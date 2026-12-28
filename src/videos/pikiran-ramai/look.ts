// PIKIRAN-RAMAI look (pedesaan): calm starry village night, day beat for "siang sibuk",
// golden solusi (daftar besok), peaceful night ending. Mirrors scroll.
import type {Tod} from '../../engine/look/look';
import {rgb, type MoodKey, type MoodName, type MoodState} from '../../engine/look/moods';
export const TOD: [number, Tod][] = [[0, 'day'], [999, 'golden']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
export const MOOD = (_f: number) => 0;
const mk = (at: string, mood: MoodName, o: Partial<MoodState> = {}, blend = 0): MoodKey =>
  ({at, mood, o, blend, scene: {sunAzWorld: mood === 'golden' ? -50 : 30}} as MoodKey);
export const MOODS: MoodKey[] = [
  mk('hook', 'night-fire', {fogD: 0.004, fogH: 0.05, stars: 1, rain: 0}),
  mk('antre', 'night-fire', {fogD: 0.004, fogH: 0.05, stars: 1, rain: 0}),
  mk('sepi', 'day', {fogD: 0.0026, fogH: 0.04, sat: 0.95, fogCol: rgb('#c9d8cf'), skyTop: rgb('#6d9fc4'), skyHor: rgb('#e8ecd2'), sunI: 2.0}),
  mk('waspada', 'night-fire', {fogD: 0.0032, fogH: 0.04, stars: 1, rain: 0}),
  mk('solusi', 'golden', {fogD: 0.002, fogH: 0.05, sat: 1.08}),
  mk('tidur', 'night-fire', {fogD: 0.003, fogH: 0.05, stars: 1, rain: 0}),
];
export const FX: never[] = [];
export const TRANSITIONS = [
  {at: 'antre', kind: 'cut' as const},
  {at: 'sepi', kind: 'cut' as const},
  {at: 'waspada', kind: 'dissolve' as const, frames: 10},
  {at: 'solusi', kind: 'dissolve' as const, frames: 10},
  {at: 'tidur', kind: 'dissolve' as const, frames: 10},
];
export const CAPTIONS = [{from: 0, to: 999, y: 0.72}];
export const CAPTION_STYLE = {proper: ['udin'], size: 66, stroke: 9, weight: 800, font: '"Arial Rounded MT Bold", "Arial Black", sans-serif', shadow: 4, shadowA: 0.5};
export const WATERMARK = 'RUANG GELAP';
export const KEYS: never[] = [];
export const LOOK_DEBUG = false;
// HOOK OVERLAY (0-3s, big text "SIANG TENANG, MALAM SEMUA MASALAH ANTRE DI KEPALA?",
// keyword yellow): engine has no hook-text overlay mechanism yet (only WATERMARK + captions),
// and shared engine files are not to be edited for this build -> add at ffmpeg edit stage.
