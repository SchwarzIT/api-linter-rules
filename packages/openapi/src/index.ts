import { oas3 } from "@stoplight/spectral-formats";
import { infoDescription } from "./rules/documentation/info-description";
import { contactInformation } from "./rules/documentation/contact-information";
import { commonResponsesUnauthorized } from "./rules/endpoint/common-responses-unauthorized";
import { mustDefineExampleSchema } from "./rules/endpoint/must-define-example-schema";
import { noHttpVerbsInResources } from "./rules/endpoint/no-http-verbs-in-resources";
import { pathMustSpecifyTags } from "./rules/endpoint/path-must-specify-tags";
import { mustHavePath } from "./rules/general/must-have-path";
import { openapiVersionOas30x } from "./rules/general/openapi-version-oas30x";
import { mustDeclareSecurityScheme } from "./rules/general/must-declare-security-scheme";
import { operationMustHaveDescription } from "./rules/documentation/operation-must-have-description";
import { parameterMustHaveDescription } from "./rules/documentation/parameter-must-have-description";
import { operationMustDefineSuccessSchema } from "./rules/endpoint/operation-must-define-success-schema";
import { oas } from "@stoplight/spectral-rulesets";

const ruleset = {
  extends: [[oas, "recommended"]],
  formats: [oas3],
  rules: {
    "info-description": infoDescription,
    "contact-information": contactInformation,
    "common-responses-unauthorized": commonResponsesUnauthorized,
    "must-define-example-schema": mustDefineExampleSchema,
    "no-http-verbs-in-resources": noHttpVerbsInResources,
    "path-must-specify-tags": pathMustSpecifyTags,
    "must-have-path": mustHavePath,
    "openapi-version-oas30x": openapiVersionOas30x,
    "must-declare-security-scheme": mustDeclareSecurityScheme,
    "operation-must-have-description": operationMustHaveDescription,
    "parameter-must-have-description": parameterMustHaveDescription,
    "operation-must-define-success-schema": operationMustDefineSuccessSchema,
    // 'path-must-match-api-standards': pathMustMatchApiStandards, // Rule is still under discussion and therefor disabled
    // 'servers-must-match-api-standards': serversMustMatchApiStandards, // Rule is still under discussion and therefor disabled
    "operation-tag-defined": "off",
  },
};

export default ruleset;
