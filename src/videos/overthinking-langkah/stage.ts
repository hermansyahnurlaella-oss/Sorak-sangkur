// OVERTHINKING-LANGKAH staging: flat listicle format — the scene is drawn by set.tsx
// FlatScene (DOM/SVG). This stage only exists so engine imports/gates stay satisfied.
import {TOTAL, shotAt} from '../../engine/core/clock';
import type {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
export function stage(_f: number): Stage {
  return {people: [{who: 'udinFinal', p: [0, 0, 7.2], seed: 7}], carts: [], extra: [], cars: [], meters: [], things: {}, clock: 12, nStoryCars: 0};
}
