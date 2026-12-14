import type { RuleDefinition } from "@stoplight/spectral-core";
import { truthy } from "@stoplight/spectral-functions";

export const parameterMustHaveDescription: RuleDefinition = {
  description:
    "Every parameter must have a description so an AI agent understands its MCP tool input",
  message: "{{description}}; missing {{path}}",
  severity: "warn",
  given:
    "$.paths[?(!@property.match(/well-known/ig))][get,post,put,patch,delete].parameters[*]",
  then: {
    field: "description",
    function: truthy,
  },
};
