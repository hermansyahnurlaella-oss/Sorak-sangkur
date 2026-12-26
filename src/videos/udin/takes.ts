// UDIN camera: one take per beat, hard cuts between acts (dissolve into flashback/ending via look.ts).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  calendar: [[1.05, 1.25, 6.55], 0.55],
  clockboard: [[1.15, 1.55, 6.55], 0.5],
};
export const TAKES: Take[] = [
  {name: 'hook', why: 'tired Udin at midnight, push in', keys: [
    K(R.hook, ['udin', 'prop:clockboard'], 'MS', 14, 4, 42, {push: 1.08}),
    K(T('hook', 'lembur'), 'udin', 'MCU', 8, 2, 40, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.05})]},
  {name: 'kantor', why: 'boss with papers vs Udin', keys: [
    K(R.kantor, ['udin', 'banker'], 'FS', 16, 5, 44, {push: 1.05}),
    K(T('kantor', "'Siap,"), 'udin', 'MS', 10, 3, 42, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.05}),
    K(T('kantor', "'Tolong,"), 'udin', 'MCU', 4, 2, 40, {move: 'push', lead: 0.3, dur: 0.8, push: 1.04})]},
  {name: 'teman', why: 'friend asks, Udin says yes again', keys: [
    K(R.teman, ['udin', 'youngwoman'], 'FS', -16, 5, 44, {push: 1.05}),
    K(T('teman', 'capek.'), 'udin', 'MS', -8, 3, 42, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.05})]},
  {name: 'kecil', why: 'flashback: praised for obeying', keys: [
    K(R.kecil, ['kid', 'teacher', 'udin'], 'FS', 14, 5, 44, {push: 1.05}),
    K(T('kecil', 'berbahaya.'), ['kid', 'udin'], 'MS', 8, 3, 42, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.05})]},
  {name: 'kalender', why: 'full calendar, Udin slumps', keys: [
    K(R.kalender, ['udin', 'prop:calendar'], 'MS', -14, 4, 42, {push: 1.06}),
    K(T('kalender', 'kita.'), 'udin', 'MCU', -6, 2, 40, {move: 'push', lead: 0.4, dur: 1.0, push: 1.04})]},
  {name: 'pulang', why: 'sunset walk home, calm', keys: [
    K(R.pulang, 'udin', 'MS', 12, 3, 42, {push: 1.02, creep: 1}),
    K(T('pulang', 'jahat.'), 'udin', 'FS', 12, 4, 44, {move: 'pull', lead: 0.6, dur: 2.0, push: 1.01, creep: 1})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
