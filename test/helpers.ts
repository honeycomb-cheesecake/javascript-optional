/**
 * Shared fixtures for the test suites.
 */

/** RFC 4122 version 4 UUID. */
export const UUID_V4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

/** Values that are set (not null/undefined), including falsy ones. */
export const DEFINED_VALUES: Array<[string, unknown]> = [
  ["non-empty string", "value"],
  ["empty string", ""],
  ["whitespace string", " "],
  ["zero", 0],
  ["negative number", -1],
  ["NaN", NaN],
  ["false", false],
  ["true", true],
  ["empty array", []],
  ["array", [1, 2]],
  ["empty object", {}],
  ["object", { a: 1 }],
  ["empty map", new Map()],
  ["empty set", new Set()],
  ["function", () => 1],
  ["symbol", Symbol("s")],
  ["bigint", BigInt(1)],
  ["date", new Date(0)],
];

/** Values that are not set. */
export const UNDEFINED_VALUES: Array<[string, null | undefined]> = [
  ["null", null],
  ["undefined", undefined],
];
