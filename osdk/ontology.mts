import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-suki under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objChassisAttestation = defineObject({
  apiName: "ChassisAttestation",
  displayName: "Chassis Attestation",
  pluralDisplayName: "Chassis Attestations",
  description: "Attestation record for a completed tractor chassis frame, verifying structural integrity and weld quality per ADR-2605261500 R0 manufacturing standards.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    chassisSerial: str(),
    frameGaugeMm: dbl(),
    weldPassRate: dbl(),
    attestationTimestamp: ts(),
    isStructurallyCertified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPowertrainAttestation = defineObject({
  apiName: "PowertrainAttestation",
  displayName: "Powertrain Attestation",
  pluralDisplayName: "Powertrain Attestations",
  description: "Attestation for the fossil-fuel-only diesel powertrain assembly, covering engine block, fuel system, and mechanical PTO output — explicitly rejecting DRM ECU and electronic control",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    engineSerial: str(),
    ratedHorsepower: int(),
    fuelSystemType: str(),
    attestationTimestamp: ts(),
    hasMechanicalGovernor: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFieldTestRecord = defineObject({
  apiName: "FieldTestRecord",
  displayName: "Field Test Record",
  pluralDisplayName: "Field Test Records",
  description: "Record of on-farm field testing for a completed tractor unit, documenting operational performance under community-scale farming conditions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    testDate: ts(),
    fieldAreaHectares: dbl(),
    plowDepthCm: dbl(),
    hoursOperated: dbl(),
    isFieldTestPassed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSilenSukiReview = defineObject({
  apiName: "SilenSukiReview",
  displayName: "Silen Suki Review",
  pluralDisplayName: "Silen Suki Reviews",
  description: "Quality review record for a completed tractor unit, covering paint finish, electrical ECU-free diagnostics, hitch PTO compatibility, and emissions audit compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reviewDate: ts(),
    paintQualityScore: int(),
    hitchPtoCompatible: bool(),
    emissionsAuditPassed: bool(),
    reviewerNotes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEmissionsAuditRecord = defineObject({
  apiName: "EmissionsAuditRecord",
  displayName: "Emissions Audit Record",
  pluralDisplayName: "Emissions Audit Records",
  description: "Audit record documenting emissions compliance for a tractor unit, verifying fossil-fuel-only powertrain output against community-scale farming emission thresholds.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    auditDate: ts(),
    noxEmissionGperHour: dbl(),
    pmEmissionGperHour: dbl(),
    isAuditCompliant: bool(),
    auditorSignature: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCabAttestation = defineObject({
  apiName: "CabAttestation",
  displayName: "Cab Attestation",
  pluralDisplayName: "Cab Attestations",
  description: "Attestation record for the operator cab assembly, verifying ergonomic fit, visibility, and absence of surveillance hardware integration per the suki manufacturing methodology.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cabSerial: str(),
    visibilityAngleDeg: dbl(),
    hasSurveillanceHardware: bool(),
    attestationTimestamp: ts(),
    ergonomicPass: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkChassisHasPowertrain = defineLink({
  apiName: "chassisHasPowertrain",
  one: {
    object: objChassisAttestation,
    metadata: {
      apiName: "powertrainRecords",
      displayName: "powertrainRecords",
      pluralDisplayName: "powertrainRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPowertrainAttestation,
    metadata: {
      apiName: "chassisRecord",
      displayName: "chassisRecord",
      pluralDisplayName: "chassisRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkChassisHasCab = defineLink({
  apiName: "chassisHasCab",
  one: {
    object: objChassisAttestation,
    metadata: {
      apiName: "cabRecords",
      displayName: "cabRecords",
      pluralDisplayName: "cabRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCabAttestation,
    metadata: {
      apiName: "chassisRecord",
      displayName: "chassisRecord",
      pluralDisplayName: "chassisRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPowertrainHasEmissionsAudit = defineLink({
  apiName: "powertrainHasEmissionsAudit",
  one: {
    object: objPowertrainAttestation,
    metadata: {
      apiName: "emissionsAuditRecords",
      displayName: "emissionsAuditRecords",
      pluralDisplayName: "emissionsAuditRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEmissionsAuditRecord,
    metadata: {
      apiName: "powertrainRecord",
      displayName: "powertrainRecord",
      pluralDisplayName: "powertrainRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkChassisHasFieldTest = defineLink({
  apiName: "chassisHasFieldTest",
  one: {
    object: objChassisAttestation,
    metadata: {
      apiName: "fieldTestRecords",
      displayName: "fieldTestRecords",
      pluralDisplayName: "fieldTestRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFieldTestRecord,
    metadata: {
      apiName: "chassisRecord",
      displayName: "chassisRecord",
      pluralDisplayName: "chassisRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFieldTestHasSilenReview = defineLink({
  apiName: "fieldTestHasSilenReview",
  one: {
    object: objFieldTestRecord,
    metadata: {
      apiName: "silenReviewRecords",
      displayName: "silenReviewRecords",
      pluralDisplayName: "silenReviewRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSilenSukiReview,
    metadata: {
      apiName: "fieldTestRecord",
      displayName: "fieldTestRecord",
      pluralDisplayName: "fieldTestRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCertifyChassisAttestation = defineCreateObjectAction({
  objectType: objChassisAttestation,
  apiName: "certify-chassis-attestation",
  displayName: "Certify Chassis Attestation",
  description: "Marks a chassis attestation as structurally certified after all weld NDT inspections pass. Sets isStructurallyCertified to true and records the attestation timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    chassisSerial: reqStr(),
    frameGaugeMm: reqDbl(),
    weldPassRate: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCertifyPowertrainAttestation = defineCreateObjectAction({
  objectType: objPowertrainAttestation,
  apiName: "certify-powertrain-attestation",
  displayName: "Certify Powertrain Attestation",
  description: "Signs off a powertrain attestation, verifying mechanical governor presence and rated horsepower within Wave 1 bounds (50-200 hp). Rejects if hasMechanicalGovernor is false.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    engineSerial: reqStr(),
    ratedHorsepower: reqInt(),
    fuelSystemType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordFieldTestResult = defineCreateObjectAction({
  objectType: objFieldTestRecord,
  apiName: "record-field-test-result",
  displayName: "Record Field Test Result",
  description: "Updates a field test record with operational results including plow depth, hours operated, and pass/fail determination based on community-scale farming criteria.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    testDate: reqTs(),
    fieldAreaHectares: reqDbl(),
    plowDepthCm: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteSilenSukiReview = defineCreateObjectAction({
  objectType: objSilenSukiReview,
  apiName: "complete-silen-suki-review",
  displayName: "Complete Silen Suki Review",
  description: "Finalizes a quality review by recording paint quality score, hitch PTO compatibility, and emissions audit pass status. Requires all linked attestation records to be certified.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reviewDate: reqTs(),
    paintQualityScore: reqInt(),
    hitchPtoCompatible: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagEmissionsAuditFailure = defineCreateObjectAction({
  objectType: objEmissionsAuditRecord,
  apiName: "flag-emissions-audit-failure",
  displayName: "Flag Emissions Audit Failure",
  description: "Marks an emissions audit record as non-compliant when NOx or PM emission rates exceed community-scale farming thresholds, triggering a powertrain rework workflow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    auditDate: reqTs(),
    noxEmissionGperHour: reqDbl(),
    pmEmissionGperHour: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCertifyCabAttestation = defineCreateObjectAction({
  objectType: objCabAttestation,
  apiName: "certify-cab-attestation",
  displayName: "Certify Cab Attestation",
  description: "Certifies a cab assembly attestation, verifying ergonomic fit and confirming zero surveillance hardware integration. Rejects if hasSurveillanceHardware is true.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cabSerial: reqStr(),
    visibilityAngleDeg: reqDbl(),
    hasSurveillanceHardware: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
