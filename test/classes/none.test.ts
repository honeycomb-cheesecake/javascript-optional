import INone from "../../src/classes/none";
import ISome from "../../src/classes/some";
import { UUID_V4 } from "../helpers";

afterEach(() => jest.restoreAllMocks());

describe("None state", () => {

  test("isDefined returns false", () =>
    expect(new INone().isDefined()).toBe(false)
  );

  test("isEmpty returns true", () =>
    expect(new INone().isEmpty()).toBe(true)
  );
});

describe("None identity", () => {

  test("id is a version 4 UUID", () =>
    expect(new INone().id()).toMatch(UUID_V4)
  );

  test("id is stable across calls", () => {
    const none = new INone();
    expect(none.id()).toBe(none.id());
  });

  test("id is unique per instance", () =>
    expect(new INone().id()).not.toBe(new INone().id())
  );

  test("timestamp is the creation time", () => {
    jest.spyOn(Date, "now").mockReturnValue(1234567890);
    expect(new INone().timestamp()).toBe(1234567890);
  });

  test("timestamp does not change after creation", () => {
    const now = jest.spyOn(Date, "now").mockReturnValue(1000);
    const none = new INone();
    now.mockReturnValue(2000);
    expect(none.timestamp()).toBe(1000);
  });
});

describe("None operations do not call the function", () => {

  test("forEach", () => {
    const func = jest.fn();
    expect(new INone().forEach(func)).toBeUndefined();
    expect(func).not.toHaveBeenCalled();
  });

  test("map returns a new None", () => {
    const func = jest.fn(() => "value");
    const none = new INone<string>();
    const mapped = none.map(func);
    expect(func).not.toHaveBeenCalled();
    expect(mapped).toBeInstanceOf(INone);
    expect(mapped).not.toBe(none);
  });

  test("flatMap returns None", () => {
    const func = jest.fn(() => new ISome("value"));
    const mapped = new INone<string>().flatMap(func);
    expect(func).not.toHaveBeenCalled();
    expect(mapped).toBeInstanceOf(INone);
  });

  test("chained map and flatMap stay None", () =>
    expect(new INone<number>().map(x => x + 1).flatMap(x => new ISome(x)).isEmpty()).toBe(true)
  );
});

describe("None getters", () => {

  test("getOrElse returns the fallback", () =>
    expect(new INone<string>().getOrElse("fallback")).toBe("fallback")
  );

  test("getOrElse returns falsy fallbacks unchanged", () => {
    expect(new INone<number>().getOrElse(0)).toBe(0);
    expect(new INone<string>().getOrElse("")).toBe("");
  });

  test("getOrError throws the exact error passed", () => {
    const error = new TypeError("None shall throw error.");
    expect(() => new INone().getOrError(error)).toThrow(error);
  });

  test("getOrError preserves the error type", () =>
    expect(() => new INone().getOrError(new RangeError("range"))).toThrow(RangeError)
  );

  test("getOrNull returns null", () =>
    expect(new INone().getOrNull()).toBeNull()
  );

  test("getOrUndefined returns undefined", () =>
    expect(new INone().getOrUndefined()).toBeUndefined()
  );
});

describe("None doOtherwise", () => {

  test("applies only the none function and returns its result", () => {
    const someFunc = jest.fn(() => "some");
    const noneFunc = jest.fn(() => "none");
    expect(new INone().doOtherwise(someFunc, noneFunc)).toBe("none");
    expect(noneFunc).toHaveBeenCalledTimes(1);
    expect(noneFunc).toHaveBeenCalledWith();
    expect(someFunc).not.toHaveBeenCalled();
  });

  test("propagates errors thrown by the none function", () =>
    expect(() => new INone().doOtherwise(() => 1, () => { throw new Error("boom"); })).toThrow("boom")
  );
});
