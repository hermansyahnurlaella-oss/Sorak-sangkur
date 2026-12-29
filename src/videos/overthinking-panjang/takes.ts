// OVERTHINKING-LANGKAH takes: flat format, camera unused (FlatScene). One dummy take
// per shot so camera/gate tooling that reads TAKES stays satisfied.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = Object.entries(R).map(([name, t]) => ({
  name, why: 'flat listicle scene ' + name,
  keys: [K(t, 'udinFinal', 'MS', 0, 4, 42, {push: 1.0})],
}));
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
