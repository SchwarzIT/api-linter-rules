import type { RuleDefinition } from "@stoplight/spectral-core";
import { truthy } from "@stoplight/spectral-functions";

export const operationMustDefineSuccessSchema: RuleDefinition = {
  description:
    "Every 2xx JSON response must define a schema so an AI agent understands its MCP tool output",
  message: "{{description}}; missing at {{path}}",
  severity: "warn",
  given:
    "$.paths[?(!@property.match(/well-known/ig))][get,post,put,patch,delete].responses[?(@property.match(/^2\\d\\d$/))].content[application/json]",
  then: {
    field: "schema",
    function: truthy,
  },
};
