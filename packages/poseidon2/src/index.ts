/**
 * Poseidon2 permutations over the BN254 and BLS12-381 scalar fields.
 * Based on https://eprint.iacr.org/2023/323 and compatible with the Rust taceo-poseidon2 crate.
 *
 * This package provides the permutation only (not a hash API).
 */

export { bls12_381 } from './bls12_381.js';
export { bn254 } from './bn254.js';
export type { Poseidon2Params, Fr } from './perm.js';
export { permutation, permutationInPlace } from './perm.js';
