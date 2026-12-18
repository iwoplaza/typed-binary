export type Endianness = 'big' | 'little';

type Float16ArrayIfAvailable = typeof globalThis extends { Float16Array: { prototype: infer P } }
  ? P
  : never;

export type BufferView =
  | Int8Array
  | Uint8Array
  | Uint8ClampedArray
  | Int16Array
  | Uint16Array
  | Int32Array
  | Uint32Array
  | Float16ArrayIfAvailable
  | Float32Array
  | Float64Array;
