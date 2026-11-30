import DoOtherwise from "../../src/factories/do-otherwise";
import GetOrElse from "../../src/factories/get-or-else";
import OptionOrElse from "../../src/factories/option-or-else";
import { DEFINED_VALUES, UNDEFINED_VALUES } from "../helpers";

describe("GetOrElse", () => {

  test.each(DEFINED_VALUES)("returns a set value (%s), not the fallback", (_, value) =>
    expect(GetOrElse<unknown>(value, "fallback")).toBe(value)
  );

  test.each(UNDEFINED_VALUES)("returns the fallback for %s", (_, value) =>
    expect(GetOrElse<string>(value, "fallback")).toBe("fallback")
  );

  test("returns a falsy fallback unchanged", () =>
    expect(GetOrElse<number>(null, 0)).toBe(0)
  );
});

describe("OptionOrElse (deprecated alias of GetOrElse)", () => {

  test.each([...DEFINED_VALUES, ...UNDEFINED_VALUES])("matches GetOrElse for %s", (_, value) =>
    expect(OptionOrElse<unknown>(value, "fallback")).toBe(GetOrElse<unknown>(value, "fallback"))
  );
});

describe("DoOtherwise", () => {

  test.each(DEFINED_VALUES)("applies only the some function for a set value (%s)", (_, value) => {
    const someFunc = jest.fn(() => "some");
    const noneFunc = jest.fn(() => "none");
    expect(DoOtherwise<unknown, string>(value, someFunc, noneFunc)).toBe("some");
    expect(someFunc).toHaveBeenCalledTimes(1);
    expect(someFunc).toHaveBeenCalledWith(value);
    expect(noneFunc).not.toHaveBeenCalled();
  });

  test.each(UNDEFINED_VALUES)("applies only the none function for %s", (_, value) => {
    const someFunc = jest.fn(() => "some");
    const noneFunc = jest.fn(() => "none");
    expect(DoOtherwise<unknown, string>(value, someFunc, noneFunc)).toBe("none");
    expect(noneFunc).toHaveBeenCalledTimes(1);
    expect(someFunc).not.toHaveBeenCalled();
  });

  test("returns the result of the applied function", () =>
    expect(DoOtherwise(2, x => x * 21, () => 0)).toBe(42)
  );
});
