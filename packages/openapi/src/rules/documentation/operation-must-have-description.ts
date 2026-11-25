import type { RuleDefinition } from "@stoplight/spectral-core";
import { truthy } from "@stoplight/spectral-functions";

export const operationMustHaveDescription: RuleDefinition = {
  description:
    "Every operation must have a description so an AI agent knows when to call its MCP tool",
  message: "{{description}}; missing at {{path}}",
  severity: "warn",
  given:
    "$.paths[?(!@property.match(/well-known/ig))][get,post,put,patch,delete]",
  then: {
    field: "description",
    function: truthy,
  },
};
