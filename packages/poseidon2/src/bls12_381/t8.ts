import { Fr } from './field.js';
import {
  permutation as perm,
  permutationInPlace as permInPlace,
} from '../perm.js';
import { getParamsT8 } from './params.js';

const params = /* @__PURE__ */ getParamsT8(Fr);

/** Poseidon2 permutation for state size t=8 over BLS12-381. Returns new state. */
export function permutation(state: readonly bigint[]): bigint[] {
  if (state.length !== 8) throw new Error('State must have length 8');
  return perm(Fr, state, params);
}

/** Poseidon2 permutation for state size t=8 over BLS12-381. Mutates state in place. */
export function permutationInPlace(state: bigint[]): void {
  if (state.length !== 8) throw new Error('State must have length 8');
  permInPlace(Fr, state, params);
}
