export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4520-carwash" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-452-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.carwashops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4520Carwas" as const;
export const ONTOLOGY_DISPLAY_NAME = "Vehicle Wash Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for vehicle washing and polishing operations covering ticket intake, effluent compliance, discharge permits, wash phases, and vehicle return." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/carwash-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "WashTicket": "entityId",
  "WashPhase": "entityId",
  "EffluentAssessment": "entityId",
  "DischargePermit": "entityId",
  "WashBay": "entityId",
  "Operator": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "create-wash-ticket": {
    "objectType": "WashTicket",
    "primaryKey": "entityId"
  },
  "advance-wash-phase": {
    "objectType": "WashPhase",
    "primaryKey": "entityId"
  },
  "submit-effluent-assessment": {
    "objectType": "EffluentAssessment",
    "primaryKey": "entityId"
  },
  "renew-discharge-permit": {
    "objectType": "DischargePermit",
    "primaryKey": "entityId"
  },
  "assign-operator-to-bay": {
    "objectType": "WashBay",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
