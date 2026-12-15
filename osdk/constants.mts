export const REPO_FULL_NAME = "cloud-itonami/app-itonami-suki" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-suki-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.sukifarmtractormanufacturing" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiSuki" as const;
export const ONTOLOGY_DISPLAY_NAME = "Suki Farm Tractor Manufacturing Ontology" as const;
export const ONTOLOGY_SUMMARY = "Tier-B ontology for religious-corp first-party farm tractor assembly, covering component attestation, chassis build, field testing, and community-scale dealer handoff for the suki manufacturing pipeli" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/suki-farm-tractor-manufacturing-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ChassisAttestation": "entityId",
  "PowertrainAttestation": "entityId",
  "FieldTestRecord": "entityId",
  "SilenSukiReview": "entityId",
  "EmissionsAuditRecord": "entityId",
  "CabAttestation": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "certify-chassis-attestation": {
    "objectType": "ChassisAttestation",
    "primaryKey": "entityId"
  },
  "certify-powertrain-attestation": {
    "objectType": "PowertrainAttestation",
    "primaryKey": "entityId"
  },
  "record-field-test-result": {
    "objectType": "FieldTestRecord",
    "primaryKey": "entityId"
  },
  "complete-silen-suki-review": {
    "objectType": "SilenSukiReview",
    "primaryKey": "entityId"
  },
  "flag-emissions-audit-failure": {
    "objectType": "EmissionsAuditRecord",
    "primaryKey": "entityId"
  },
  "certify-cab-attestation": {
    "objectType": "CabAttestation",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
