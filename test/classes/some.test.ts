import INone from "../../src/classes/none";
import ISome from "../../src/classes/some";
import { DEFINED_VALUES, UNDEFINED_VALUES, UUID_V4 } from "../helpers";

afterEach(() => jest.restoreAllMocks());

describe("Some construction", () => {

  test.each(DEFINED_VALUES)("accepts a set value (%s)", (_, value) =>
    expect(new ISome(value).getOrNull()).toBe(value)
  );

  test.each(UNDEFINED_VALUES)("throws when constructed with %s", (label, value) =>
    expect(() => new ISome(value)).toThrow(new Error(`Set value cannot be ${label}.`))
  );

  test("keeps the same reference for object values", () => {
    const value = { a: 1 };
    expect(new ISome(value).getOrError(new Error("unused"))).toBe(value);
  });
});

describe("Some state", () => {

  test("isDefined returns true", () =>
    expect(new ISome("value").isDefined()).toBe(true)
  );

  test("isEmpty returns false", () =>
    expect(new ISome("value").isEmpty()).toBe(false)
  );
});

describe("Some identity", () => {

  test("id is a version 4 UUID", () =>
    expect(new ISome("value").id()).toMatch(UUID_V4)
  );

  test("id is stable across calls", () => {
    const some = new ISome("value");
    expect(some.id()).toBe(some.id());
  });

  test("id is unique per instance, even for equal values", () =>
    expect(new ISome("value").id()).not.toBe(new ISome("value").id())
  );

  test("timestamp is the creation time", () => {
    jest.spyOn(Date, "now").mockReturnValue(1234567890);
    expect(new ISome("value").timestamp()).toBe(1234567890);
  });

  test("timestamp does not change after creation", () => {
    const now = jest.spyOn(Date, "now").mockReturnValue(1000);
    const some = new ISome("value");
    now.mockReturnValue(2000);
    expect(some.timestamp()).toBe(1000);
  });
});

describe("Some forEach", () => {

  test("calls the function once with the value", () => {
    const func = jest.fn();
    new ISome("value").forEach(func);
    expect(func).toHaveBeenCalledTimes(1);
    expect(func).toHaveBeenCalledWith("value");
  });

  test("returns undefined", () =>
    expect(new ISome("value").forEach(() => "ignored")).toBeUndefined()
  );
});

describe("Some map", () => {

  test("applies the function and wraps the result in Some", () => {
    const mapped = new ISome(2).map(x => x * 10);
    expect(mapped).toBeInstanceOf(ISome);
    expect(mapped.getOrNull()).toBe(20);
  });

  test("calls the function once with the value", () => {
    const func = jest.fn(() => 1);
    new ISome("value").map(func);
    expect(func).toHaveBeenCalledTimes(1);
    expect(func).toHaveBeenCalledWith("value");
  });

  test.each(UNDEFINED_VALUES)("returns None when the function returns %s", (_, result) =>
    expect(new ISome("value").map(() => result)).toBeInstanceOf(INone)
  );

  test.each(DEFINED_VALUES)("returns Some when the function returns a set value (%s)", (_, result) =>
    expect(new ISome("value").map(() => result).isDefined()).toBe(true)
  );

  test("can change the value type", () =>
    expect(new ISome(3).map(x => `${x}!`).getOrNull()).toBe("3!")
  );

  test("chains", () =>
    expect(new ISome(1).map(x => x + 1).map(x => x * 3).getOrNull()).toBe(6)
  );

  test("short-circuits the chain after a null result", () => {
    const after = jest.fn();
    const result = new ISome(1).map(() => null).map(after);
    expect(after).not.toHaveBeenCalled();
    expect(result.isEmpty()).toBe(true);
  });

  test("returns a new instance", () => {
    const some = new ISome(1);
    expect(some.map(x => x)).not.toBe(some);
  });

  test("propagates errors thrown by the function", () =>
    expect(() => new ISome(1).map(() => { throw new Error("boom"); })).toThrow("boom")
  );
});

describe("Some flatMap", () => {

  test("returns the option produced by the function", () => {
    const inner = new ISome("inner");
    expect(new ISome("value").flatMap(() => inner)).toBe(inner);
  });

  test("can return None", () => {
    const none = new INone<string>();
    expect(new ISome("value").flatMap(() => none)).toBe(none);
  });

  test("calls the function once with the value", () => {
    const func = jest.fn(() => new INone());
    new ISome("value").flatMap(func);
    expect(func).toHaveBeenCalledTimes(1);
    expect(func).toHaveBeenCalledWith("value");
  });

  test("chains", () => {
    const half = (x: number) => x % 2 === 0 ? new ISome(x / 2) : new INone<number>();
    expect(new ISome(8).flatMap(half).flatMap(half).getOrNull()).toBe(2);
    expect(new ISome(6).flatMap(half).flatMap(half).isEmpty()).toBe(true);
  });
});

describe("Some getters", () => {

  test("getOrElse returns the value, not the fallback", () =>
    expect(new ISome("value").getOrElse("fallback")).toBe("value")
  );

  test("getOrError returns the value and does not throw", () =>
    expect(new ISome("value").getOrError(new Error("Some shall NOT throw error."))).toBe("value")
  );

  test("getOrNull returns the value", () =>
    expect(new ISome("value").getOrNull()).toBe("value")
  );

  test("getOrUndefined returns the value", () =>
    expect(new ISome("value").getOrUndefined()).toBe("value")
  );

  test.each([["zero", 0], ["false", false], ["empty string", ""]])(
    "getters return falsy values (%s) rather than fallbacks", (_, value) => {
      const some = new ISome<unknown>(value);
      expect(some.getOrElse("fallback")).toBe(value);
      expect(some.getOrNull()).toBe(value);
      expect(some.getOrUndefined()).toBe(value);
    }
  );
});

describe("Some doOtherwise", () => {

  test("applies only the some function and returns its result", () => {
    const someFunc = jest.fn((x: number) => x + 1);
    const noneFunc = jest.fn(() => -1);
    expect(new ISome(1).doOtherwise(someFunc, noneFunc)).toBe(2);
    expect(someFunc).toHaveBeenCalledTimes(1);
    expect(someFunc).toHaveBeenCalledWith(1);
    expect(noneFunc).not.toHaveBeenCalled();
  });

  test("returns undefined/null results from the some function unchanged", () => {
    expect(new ISome(1).doOtherwise(() => undefined, () => "none")).toBeUndefined();
    expect(new ISome(1).doOtherwise(() => null, () => "none")).toBeNull();
  });
});
