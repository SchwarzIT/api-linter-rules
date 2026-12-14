import { beforeAll, describe, expect, it } from "vitest";
import { Spectral } from "@stoplight/spectral-core";
import { operationMustHaveDescription } from "./operation-must-have-description";

const spec = (description?: string) => ({
  paths: {
    "/products": {
      get: { description, responses: { "200": { description: "ok" } } },
    },
  },
});

describe("operation-must-have-description", () => {
  let spectral: Spectral;

  beforeAll(() => {
    spectral = new Spectral();
    spectral.setRuleset({
      rules: {
        "operation-must-have-description": operationMustHaveDescription,
      },
    });
  });

  it("has no errors", async () => {
    const result = await spectral.run(spec("List all products."));

    expect(result).toHaveLength(0);
  });

  it("fails when the operation has no description", async () => {
    const result = await spectral.run(spec());

    expect(result).toHaveLength(1);
    expect(result[0]?.code).toEqual("operation-must-have-description");
  });
});
