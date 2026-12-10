---
'@taceo/poseidon2': minor
---

Add Poseidon2 permutations over the BLS12-381 scalar field: `bls12_381.t2`, `t3`, `t4`, `t8`, `t12` and `t16`, each with `permutation` and `permutationInPlace`, matching the existing `bn254` API. Parameters and known-answer tests come from the Rust `taceo-poseidon2` 0.3.2 crate.

Mark the per-width parameter setup as pure so tree-shaking bundlers can drop the unused curve's constants when consuming the ESM build.
