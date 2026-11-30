import INone from "../../src/classes/none";
import ISome from "../../src/classes/some";
import NoneFactory from "../../src/factories/none";
import OptionFactory from "../../src/factories/option";
import SomeFactory from "../../src/factories/some";
import { DEFINED_VALUES, UNDEFINED_VALUES } from "../helpers";

describe("Option", () => {

  test.each(DEFINED_VALUES)("returns Some for a set value (%s)", (_, value) => {
    const option = OptionFactory(value);
    expect(option).toBeInstanceOf(ISome);
    expect(option.getOrNull()).toBe(value);
  });

  test.each(UNDEFINED_VALUES)("returns None for %s", (_, value) =>
    expect(OptionFactory(value)).toBeInstanceOf(INone)
  );

  test("returns None when called with no argument", () =>
    expect(OptionFactory()).toBeInstanceOf(INone)
  );

  test("returns a new instance on every call", () =>
    expect(OptionFactory(1)).not.toBe(OptionFactory(1))
  );
});

describe("Some factory", () => {

  test("returns a Some holding the value", () => {
    const some = SomeFactory("value");
    expect(some).toBeInstanceOf(ISome);
    expect(some.getOrNull()).toBe("value");
  });

  test.each(UNDEFINED_VALUES)("throws for %s", (label, value) =>
    expect(() => SomeFactory(value)).toThrow(`Set value cannot be ${label}.`)
  );
});

describe("None factory", () => {

  test("returns a None", () =>
    expect(NoneFactory()).toBeInstanceOf(INone)
  );

  test("returns a new instance on every call", () =>
    expect(NoneFactory()).not.toBe(NoneFactory())
  );
});
