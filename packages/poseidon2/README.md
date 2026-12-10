# @taceo/poseidon2

Poseidon2 permutations for the BN254 and BLS12-381 scalar fields, with **parity** to the Rust [taceo-poseidon2](https://github.com/TaceoLabs/eddsa-babyjubjub/tree/main/poseidon2) crate.

Based on [Poseidon2 (eprint.iacr.org/2023/323)](https://eprint.iacr.org/2023/323). Parameters are compatible with the [HorizenLabs parameter script](https://github.com/HorizenLabs/poseidon2/blob/main/poseidon2_rust_params.sage).

## Installation

```bash
pnpm add @taceo/poseidon2
```

## Usage

```ts
import { bls12_381, bn254 } from '@taceo/poseidon2';

// State sizes t=2, t=3, t=4, t=8, t=12, t=16
const state = [0n, 1n, 2n, 3n];
const out = bn254.t4.permutation(state); // returns new array
bn254.t4.permutationInPlace(state); // mutates in place

const blsOut = bls12_381.t4.permutation([0n, 1n, 2n, 3n]);
```

Field elements are `bigint` values in the scalar field of the chosen curve:

- `bn254.*` — BN254 scalar field `Fr` (`@noble/curves`' `bn254_Fr`)
- `bls12_381.*` — BLS12-381 scalar field `Fr` (built with `@noble/curves`' `Field`)

Canonical inputs are in `[0, p)`; other values are reduced modulo `p`.
The permutations use variable-time JavaScript `bigint` arithmetic. Use a constant-time implementation when processing secret inputs in a context where timing can be observed.

## API

- **`bn254.t2` … `bn254.t16`** — BN254 permutation for state size 2, 3, 4, 8, 12, 16
- **`bls12_381.t2` … `bls12_381.t16`** — BLS12-381 permutation for state size 2, 3, 4, 8, 12, 16
  - **`permutation(state: readonly bigint[]): bigint[]`** — returns new state
  - **`permutationInPlace(state: bigint[]): void`** — mutates state

Each method throws if `state.length` does not equal the width.

The BLS12-381 constants come from the [Rust parameter files for `taceo-poseidon2` 0.3.2](https://github.com/TaceoLabs/eddsa-babyjubjub/tree/b6417b4ce341309b73ce44ec0719c1fcea1b59a8/poseidon2/src/bls12_381).

## License

MIT or Apache 2.0
