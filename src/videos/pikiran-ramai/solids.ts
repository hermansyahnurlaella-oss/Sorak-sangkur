// PIKIRAN-RAMAI solids: pedesaan kit solids (village path scenes) + gate waivers.
import {pedesaanSolids} from '../../engine/kits/pedesaan/pedesaan';
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [...pedesaanSolids()];
export const LOGIC_SOLIDS: Box[] = pedesaanSolids().filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
