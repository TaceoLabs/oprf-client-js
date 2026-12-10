/**
 * BLS12-381 Poseidon2 parameters (round constants and MDS diagonal).
 * Constants are extracted from the Rust taceo-poseidon2 crate (0.3.2).
 */

import type { IField } from '@noble/curves/abstract/modular.js';
import type { Poseidon2Params } from '../perm.js';
import * as P from './params-generated.js';

type Fr = bigint;

function buildParams(
  F: IField<Fr>,
  T: number,
  ROUNDS_P: number,
  matDiag: readonly string[],
  externalRc: readonly (readonly string[])[],
  internalRc: readonly string[]
): Poseidon2Params {
  const parse = (values: readonly string[]) =>
    values.map((s) => F.create(BigInt(s)));
  return {
    T,
    D: 5,
    ROUNDS_F: 8,
    ROUNDS_P,
    matInternalDiagM1: parse(matDiag),
    roundConstantsExternal: externalRc.map(parse),
    roundConstantsInternal: parse(internalRc),
  };
}

export function getParamsT2(F: IField<Fr>): Poseidon2Params {
  return buildParams(F, 2, P.T2_ROUNDS_P, P.T2_MAT, P.T2_EXT_RC, P.T2_INT_RC);
}

export function getParamsT3(F: IField<Fr>): Poseidon2Params {
  return buildParams(F, 3, P.T3_ROUNDS_P, P.T3_MAT, P.T3_EXT_RC, P.T3_INT_RC);
}

export function getParamsT4(F: IField<Fr>): Poseidon2Params {
  return buildParams(F, 4, P.T4_ROUNDS_P, P.T4_MAT, P.T4_EXT_RC, P.T4_INT_RC);
}

export function getParamsT8(F: IField<Fr>): Poseidon2Params {
  return buildParams(F, 8, P.T8_ROUNDS_P, P.T8_MAT, P.T8_EXT_RC, P.T8_INT_RC);
}

export function getParamsT12(F: IField<Fr>): Poseidon2Params {
  return buildParams(
    F,
    12,
    P.T12_ROUNDS_P,
    P.T12_MAT,
    P.T12_EXT_RC,
    P.T12_INT_RC
  );
}

export function getParamsT16(F: IField<Fr>): Poseidon2Params {
  return buildParams(
    F,
    16,
    P.T16_ROUNDS_P,
    P.T16_MAT,
    P.T16_EXT_RC,
    P.T16_INT_RC
  );
}
