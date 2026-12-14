import { beforeAll, describe, expect, it } from "vitest";
import { Spectral } from "@stoplight/spectral-core";
import { parameterMustHaveDescription } from "./parameter-must-have-description";

const spec = (description?: string) => ({
  paths: {
    "/products/{id}": {
      get: { parameters: [{ name: "id", in: "path", description }] },
    },
  },
});

describe("parameter-must-have-description", () => {
  let spectral: Spectral;

  beforeAll(() => {
    spectral = new Spectral();
    spectral.setRuleset({
      rules: {
        "parameter-must-have-description": parameterMustHaveDescription,
      },
    });
  });

  it("has no errors", async () => {
    const result = await spectral.run(spec("The unique product id."));

    expect(result).toHaveLength(0);
  });

  it("fails when the parameter has no description", async () => {
    const result = await spectral.run(spec());

    expect(result).toHaveLength(1);
    expect(result[0]?.code).toEqual("parameter-must-have-description");
  });
});
