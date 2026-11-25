import type { RuleDefinition } from "@stoplight/spectral-core";
import { pattern } from "@stoplight/spectral-functions";

export const openapiVersionOas30x: RuleDefinition = {
  description:
    "The OpenAPI version must be 3.0.0, 3.0.1, 3.0.2 or 3.0.3 so the spec can be auto-converted into an MCP tool server (the transcoder does not support OpenAPI 3.1).",
  message: "{{description}} Found: {{value}}",
  severity: "warn",
  given: "$.openapi",
  then: {
    function: pattern,
    functionOptions: {
      match: "^3\\.0\\.[0-3]$",
    },
  },
};
