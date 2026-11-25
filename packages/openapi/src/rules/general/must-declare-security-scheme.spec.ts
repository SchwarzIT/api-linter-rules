import { beforeAll, describe, expect, it } from "vitest";
import { Spectral } from "@stoplight/spectral-core";
import { mustDeclareSecurityScheme } from "./must-declare-security-scheme";

describe("must-declare-security-scheme", () => {
  let spectral: Spectral;

  beforeAll(() => {
    spectral = new Spectral();
    spectral.setRuleset({
      rules: { "must-declare-security-scheme": mustDeclareSecurityScheme },
    });
  });

  it("has no errors", async () => {
    const result = await spectral.run({
      components: {
        securitySchemes: {
          ApiKeyAuth: { type: "apiKey", in: "header", name: "X-APIKEY" },
        },
      },
    });

    expect(result).toHaveLength(0);
  });

  it("fails when no security scheme is declared", async () => {
    const result = await spectral.run({ components: {} });

    expect(result).toHaveLength(1);
    expect(result[0]?.code).toEqual("must-declare-security-scheme");
  });
});
