/**
 * Poseidon2 over the BLS12-381 scalar field.
 * Compatible with HorizenLabs parameter script and the Rust taceo-poseidon2 crate.
 *
 * Usage: import { bls12_381 } from '@taceo/poseidon2'
 *   bls12_381.t4.permutation(state)
 *   bls12_381.t4.permutationInPlace(state)
 */

import * as t2 from './bls12_381/t2.js';
import * as t3 from './bls12_381/t3.js';
import * as t4 from './bls12_381/t4.js';
import * as t8 from './bls12_381/t8.js';
import * as t12 from './bls12_381/t12.js';
import * as t16 from './bls12_381/t16.js';

export const bls12_381 = {
  t2,
  t3,
  t4,
  t8,
  t12,
  t16,
};
