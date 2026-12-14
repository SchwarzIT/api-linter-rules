import type { RuleDefinition } from "@stoplight/spectral-core";
import { truthy } from "@stoplight/spectral-functions";

export const mustDeclareSecurityScheme: RuleDefinition = {
  description:
    "The API must declare at least one security scheme (components.securitySchemes) so authentication is enforced when it is exposed as MCP tools.",
  message: "{{description}}; components.securitySchemes is missing",
  severity: "warn",
  given: "$",
  then: {
    field: "components.securitySchemes",
    function: truthy,
  },
};
