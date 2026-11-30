import * as optional from "../src";
import INone from "../src/classes/none";
import ISome from "../src/classes/some";
import IOption from "../src/interfaces/option";

describe("package entry point", () => {

  // IOption is type-only: tsc drops it from the build, Babel leaves an undefined key.
  test("exports the public runtime API", () =>
    expect(Object.entries(optional).filter(([, v]) => v !== undefined).map(([k]) => k).sort()).toEqual([
      "DoOtherwise",
      "GetOrElse",
      "INone",
      "ISome",
      "None",
      "Option",
      "OptionEmptyArray",
      "OptionEmptyMap",
      "OptionEmptySet",
      "OptionEmptyString",
      "OptionOrElse",
      "Some",
    ])
  );

  test("exports the classes used by the factories", () => {
    expect(optional.ISome).toBe(ISome);
    expect(optional.INone).toBe(INone);
    expect(optional.Some(1)).toBeInstanceOf(optional.ISome);
    expect(optional.None()).toBeInstanceOf(optional.INone);
  });
});

describe("end-to-end usage", () => {

  interface User { name: string; manager?: User | null; }

  const managerName = (user: User | null | undefined): IOption<string> =>
    optional.Option(user)
      .flatMap(u => optional.Option(u.manager))
      .map(m => m.name);

  test("follows a chain of optional values", () =>
    expect(managerName({ name: "a", manager: { name: "b" } }).getOrElse("none")).toBe("b")
  );

  test.each([
    ["no user", null],
    ["no manager", { name: "a" }],
    ["null manager", { name: "a", manager: null }],
  ])("falls back when the chain breaks (%s)", (_, user) =>
    expect(managerName(user as User | null).getOrElse("none")).toBe("none")
  );

  test("Some and None share the full Option interface", () => {
    const methods = (o: object) => Object.getOwnPropertyNames(Object.getPrototypeOf(o)).sort();
    expect(methods(optional.Some(1))).toEqual(methods(optional.None()));
  });
});
