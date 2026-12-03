# @taceo/oprf-core

## 0.4.2

### Patch Changes

- 23a3893: Use constant-time inversion of the blinding factor, a constant-time square root in encode-to-curve, and constant-time scalar multiplication in the proof helpers.

## 0.4.1

### Patch Changes

- 7fee7d7: Update `@noble/curves` to 2.4 and `@noble/hashes` to 2.4; fix BabyJubJub scalar field order for the corrected curve parameters in noble-curves ≥ 2.2.
- Updated dependencies [7fee7d7]
  - @taceo/poseidon2@0.2.1
