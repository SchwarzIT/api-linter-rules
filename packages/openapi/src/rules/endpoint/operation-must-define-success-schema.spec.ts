import { beforeAll, describe, expect, it } from "vitest";
import { Spectral } from "@stoplight/spectral-core";
import { operationMustDefineSuccessSchema } from "./operation-must-define-success-schema";

const spec = (mediaType: object) => ({
  paths: {
    "/products": {
      get: {
        responses: { "200": { content: { "application/json": mediaType } } },
      },
    },
  },
});

describe("operation-must-define-success-schema", () => {
  let spectral: Spectral;

  beforeAll(() => {
    spectral = new Spectral();
    spectral.setRuleset({
      rules: {
        "operation-must-define-success-schema":
          operationMustDefineSuccessSchema,
      },
    });
  });

  it("has no errors", async () => {
    const result = await spectral.run(spec({ schema: { type: "object" } }));

    expect(result).toHaveLength(0);
  });

  it("fails when the 2xx JSOn response has no schema", async () => {
    const result = await spectral.run(spec({}));

    expect(result).toHaveLength(1);
    expect(result[0]?.code).toEqual("operation-must-define-success-schema");
  });
});
