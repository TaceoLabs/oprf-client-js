import { Field } from '@noble/curves/abstract/modular.js';

// Built from the order directly: importing `bls12_381_Fr` from '@noble/curves/bls12-381.js' would bundle the whole curve.
export const Fr =
  /* @__PURE__ */ Field(
    0x73eda753299d7d483339d80809a1d80553bda402fffe5bfeffffffff00000001n
  );
