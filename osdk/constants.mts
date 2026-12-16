export const REPO_FULL_NAME = "cloud-itonami/app-itonami-suki" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-suki-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.sukifarmtractormanufacturing" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiSuki" as const;
export const ONTOLOGY_DISPLAY_NAME = "Suki Farm Tractor Manufacturing Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for artisan farm tractor assembly, attestation certification, emissions auditing, field testing, and silen-suki review workflows within the suki Tier-B manufacturing actor." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "sukiFarmTractorManufacturingToRepositoryAnchor",
    "fromObject": "CabAttestation",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "sukiFarmTractorManufacturingToCanonicalParent",
    "fromObject": "CabAttestation",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/suki-farm-tractor-manufacturing-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CabAttestation": "entityId",
  "ChassisAttestation": "entityId",
  "PowertrainAttestation": "entityId",
  "EmissionsAuditRecord": "entityId",
  "FieldTestRecord": "entityId",
  "SilenSukiReview": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "certify-cab-attestation": {
    "objectType": "CabAttestation",
    "primaryKey": "entityId"
  },
  "certify-chassis-attestation": {
    "objectType": "ChassisAttestation",
    "primaryKey": "entityId"
  },
  "certify-powertrain-attestation": {
    "objectType": "PowertrainAttestation",
    "primaryKey": "entityId"
  },
  "flag-emissions-audit-failure": {
    "objectType": "EmissionsAuditRecord",
    "primaryKey": "entityId"
  },
  "record-field-test-result": {
    "objectType": "FieldTestRecord",
    "primaryKey": "entityId"
  },
  "complete-silen-suki-review": {
    "objectType": "SilenSukiReview",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
