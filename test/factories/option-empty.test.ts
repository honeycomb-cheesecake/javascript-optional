import INone from "../../src/classes/none";
import ISome from "../../src/classes/some";
import OptionEmptyArray from "../../src/factories/option-empty-list";
import OptionEmptyMap from "../../src/factories/option-empty-map";
import OptionEmptySet from "../../src/factories/option-empty-set";
import OptionEmptyString from "../../src/factories/option-empty-string";
import { UNDEFINED_VALUES } from "../helpers";

describe("OptionEmptyArray", () => {

  test.each([["one item", [1]], ["several items", [1, 2, 3]], ["a single falsy item", [null]]])(
    "returns Some for an array with %s", (_, value) => {
      const option = OptionEmptyArray(value as unknown[]);
      expect(option).toBeInstanceOf(ISome);
      expect(option.getOrNull()).toBe(value);
    }
  );

  test("returns None for an empty array", () =>
    expect(OptionEmptyArray([])).toBeInstanceOf(INone)
  );

  test("returns Some for a sparse array with a length", () =>
    expect(OptionEmptyArray(new Array(3)).isDefined()).toBe(true)
  );

  test.each(UNDEFINED_VALUES)("returns None for %s", (_, value) =>
    expect(OptionEmptyArray(value)).toBeInstanceOf(INone)
  );

  test("returns None when called with no argument", () =>
    expect(OptionEmptyArray()).toBeInstanceOf(INone)
  );
});

describe("OptionEmptyMap", () => {

  test("returns Some for a map with entries", () => {
    const value = new Map([["a", 1]]);
    const option = OptionEmptyMap(value);
    expect(option).toBeInstanceOf(ISome);
    expect(option.getOrNull()).toBe(value);
  });

  test("returns None for an empty map", () =>
    expect(OptionEmptyMap(new Map())).toBeInstanceOf(INone)
  );

  test("returns None for a map that has been cleared", () => {
    const value = new Map([["a", 1]]);
    value.clear();
    expect(OptionEmptyMap(value)).toBeInstanceOf(INone);
  });

  test.each(UNDEFINED_VALUES)("returns None for %s", (_, value) =>
    expect(OptionEmptyMap(value)).toBeInstanceOf(INone)
  );

  test("returns None when called with no argument", () =>
    expect(OptionEmptyMap()).toBeInstanceOf(INone)
  );
});

describe("OptionEmptySet", () => {

  test("returns Some for a set with values", () => {
    const value = new Set([1]);
    const option = OptionEmptySet(value);
    expect(option).toBeInstanceOf(ISome);
    expect(option.getOrNull()).toBe(value);
  });

  test("returns None for an empty set", () =>
    expect(OptionEmptySet(new Set())).toBeInstanceOf(INone)
  );

  test.each(UNDEFINED_VALUES)("returns None for %s", (_, value) =>
    expect(OptionEmptySet(value)).toBeInstanceOf(INone)
  );

  test("returns None when called with no argument", () =>
    expect(OptionEmptySet()).toBeInstanceOf(INone)
  );
});

describe("OptionEmptyString", () => {

  test("returns Some for a non-empty string", () => {
    const option = OptionEmptyString("value");
    expect(option).toBeInstanceOf(ISome);
    expect(option.getOrNull()).toBe("value");
  });

  test("returns None for an empty string", () =>
    expect(OptionEmptyString("")).toBeInstanceOf(INone)
  );

  test.each([["a space", " "], ["a tab", "\t"], ["a newline", "\n"]])(
    "returns Some for whitespace (%s), which is not trimmed", (_, value) =>
      expect(OptionEmptyString(value).getOrNull()).toBe(value)
  );

  test.each(UNDEFINED_VALUES)("returns None for %s", (_, value) =>
    expect(OptionEmptyString(value)).toBeInstanceOf(INone)
  );

  test("returns None when called with no argument", () =>
    expect(OptionEmptyString()).toBeInstanceOf(INone)
  );

  test.each([["zero", 0], ["false", false], ["an empty array", []]])(
    "treats only \"\" as empty for non-string values (%s is Some)", (_, value) =>
      expect(OptionEmptyString<unknown>(value).isDefined()).toBe(true)
  );
});
