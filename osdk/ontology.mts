import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCabAttestation = defineObject({
  apiName: "CabAttestation",
  displayName: "Cab Attestation",
  pluralDisplayName: "Cab Attestations",
  description: "Attestation record certifying cab assembly compliance for a farm tractor unit, including ergonomic and safety verification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tractorSerialNumber: str(),
    attestationDate: ts(),
    ergonomicScore: dbl(),
    safetyCertified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objChassisAttestation = defineObject({
  apiName: "ChassisAttestation",
  displayName: "Chassis Attestation",
  pluralDisplayName: "Chassis Attestations",
  description: "Attestation record certifying chassis frame integrity, weld quality, and structural load compliance for a farm tractor unit.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tractorSerialNumber: str(),
    attestationDate: ts(),
    weldIntegrityScore: dbl(),
    loadCapacityKg: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPowertrainAttestation = defineObject({
  apiName: "PowertrainAttestation",
  displayName: "Powertrain Attestation",
  pluralDisplayName: "Powertrain Attestations",
  description: "Attestation record certifying engine, transmission, and drivetrain assembly compliance for a farm tractor unit.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tractorSerialNumber: str(),
    attestationDate: ts(),
    engineDisplacementCc: int(),
    torqueOutputNm: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEmissionsAuditRecord = defineObject({
  apiName: "EmissionsAuditRecord",
  displayName: "Emissions Audit Record",
  pluralDisplayName: "Emissions Audit Records",
  description: "Audit record tracking emissions compliance testing and regulatory certification status for a farm tractor unit.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tractorSerialNumber: str(),
    auditDate: ts(),
    noxEmissionLevel: dbl(),
    particulateEmissionLevel: dbl(),
    auditPassed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFieldTestRecord = defineObject({
  apiName: "FieldTestRecord",
  displayName: "Field Test Record",
  pluralDisplayName: "Field Test Records",
  description: "Record of on-field operational testing including tilling, plowing, and PTO performance verification for a farm tractor unit.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tractorSerialNumber: str(),
    testDate: ts(),
    tillingDepthCm: dbl(),
    plowingEfficiencyScore: dbl(),
    testPassed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSilenSukiReview = defineObject({
  apiName: "SilenSukiReview",
  displayName: "Silen-Suki Review",
  pluralDisplayName: "Silen-Suki Reviews",
  description: "Final artisan review record certifying a completed farm tractor for release to the mitsuho operator-side actor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tractorSerialNumber: str(),
    reviewDate: ts(),
    reviewerName: str(),
    reviewApproved: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCabAttestationForTractor = defineLink({
  apiName: "cabAttestationForTractor",
  one: {
    object: objCabAttestation,
    metadata: {
      apiName: "cabAttestations",
      displayName: "cabAttestations",
      pluralDisplayName: "cabAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSilenSukiReview,
    metadata: {
      apiName: "silenSukiReview",
      displayName: "silenSukiReview",
      pluralDisplayName: "silenSukiReview",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkChassisAttestationForTractor = defineLink({
  apiName: "chassisAttestationForTractor",
  one: {
    object: objChassisAttestation,
    metadata: {
      apiName: "chassisAttestations",
      displayName: "chassisAttestations",
      pluralDisplayName: "chassisAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSilenSukiReview,
    metadata: {
      apiName: "silenSukiReviewRef2",
      displayName: "silenSukiReviewRef2",
      pluralDisplayName: "silenSukiReviewRef2",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPowertrainAttestationForTractor = defineLink({
  apiName: "powertrainAttestationForTractor",
  one: {
    object: objPowertrainAttestation,
    metadata: {
      apiName: "powertrainAttestations",
      displayName: "powertrainAttestations",
      pluralDisplayName: "powertrainAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSilenSukiReview,
    metadata: {
      apiName: "silenSukiReviewRef3",
      displayName: "silenSukiReviewRef3",
      pluralDisplayName: "silenSukiReviewRef3",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEmissionsAuditForTractor = defineLink({
  apiName: "emissionsAuditForTractor",
  one: {
    object: objEmissionsAuditRecord,
    metadata: {
      apiName: "emissionsAudits",
      displayName: "emissionsAudits",
      pluralDisplayName: "emissionsAudits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSilenSukiReview,
    metadata: {
      apiName: "silenSukiReviewRef4",
      displayName: "silenSukiReviewRef4",
      pluralDisplayName: "silenSukiReviewRef4",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFieldTestForTractor = defineLink({
  apiName: "fieldTestForTractor",
  one: {
    object: objFieldTestRecord,
    metadata: {
      apiName: "fieldTests",
      displayName: "fieldTests",
      pluralDisplayName: "fieldTests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSilenSukiReview,
    metadata: {
      apiName: "silenSukiReviewRef5",
      displayName: "silenSukiReviewRef5",
      pluralDisplayName: "silenSukiReviewRef5",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "sukiFarmTractorManufacturingToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "sukiFarmTractorManufacturingGovernedRecords",
      displayName: "sukiFarmTractorManufacturingGovernedRecords",
      pluralDisplayName: "sukiFarmTractorManufacturingGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCabAttestation,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "sukiFarmTractorManufacturingToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "sukiFarmTractorManufacturingDomainItems",
      displayName: "sukiFarmTractorManufacturingDomainItems",
      pluralDisplayName: "sukiFarmTractorManufacturingDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCabAttestation,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCertifyCabAttestation = defineCreateObjectAction({
  objectType: objCabAttestation,
  apiName: "certify-cab-attestation",
  displayName: "Certify Cab Attestation",
  description: "Certifies a cab assembly attestation record, validating ergonomic and safety compliance for a farm tractor unit.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tractorSerialNumber: reqStr(),
    attestationDate: reqTs(),
    ergonomicScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCertifyChassisAttestation = defineCreateObjectAction({
  objectType: objChassisAttestation,
  apiName: "certify-chassis-attestation",
  displayName: "Certify Chassis Attestation",
  description: "Certifies a chassis frame attestation record, validating weld integrity and structural load compliance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tractorSerialNumber: reqStr(),
    attestationDate: reqTs(),
    weldIntegrityScore: reqDbl(),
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
  description: "Certifies a powertrain attestation record, validating engine, transmission, and drivetrain assembly compliance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tractorSerialNumber: reqStr(),
    attestationDate: reqTs(),
    engineDisplacementCc: reqInt(),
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
  description: "Flags an emissions audit record as failed when NOx or particulate levels exceed regulatory thresholds.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tractorSerialNumber: reqStr(),
    auditDate: reqTs(),
    noxEmissionLevel: reqDbl(),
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
  description: "Records the outcome of an on-field operational test including tilling depth and plowing efficiency metrics.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tractorSerialNumber: reqStr(),
    testDate: reqTs(),
    tillingDepthCm: reqDbl(),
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
  displayName: "Complete Silen-Suki Review",
  description: "Completes the final artisan review for a farm tractor, approving or rejecting release to the mitsuho operator-side actor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tractorSerialNumber: reqStr(),
    reviewDate: reqTs(),
    reviewerName: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
