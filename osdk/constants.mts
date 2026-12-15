export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4753" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-475-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.flooringretailoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4753" as const;
export const ONTOLOGY_DISPLAY_NAME = "Flooring Retail Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.4 4753 flooring storefront operations covering sales, inventory, installation scheduling, vendor supply coordination, and quality-concern management." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/flooring-retail-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FlooringSaleTransaction": "entityId",
  "FlooringInventoryItem": "entityId",
  "InstallationSchedule": "entityId",
  "VendorSupplyOrder": "entityId",
  "QualityConcernFlag": "entityId",
  "StoreOperatorProfile": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-flooring-sale": {
    "objectType": "FlooringSaleTransaction",
    "primaryKey": "entityId"
  },
  "update-inventory-level": {
    "objectType": "FlooringInventoryItem",
    "primaryKey": "entityId"
  },
  "schedule-installation": {
    "objectType": "InstallationSchedule",
    "primaryKey": "entityId"
  },
  "place-vendor-order": {
    "objectType": "VendorSupplyOrder",
    "primaryKey": "entityId"
  },
  "flag-quality-concern": {
    "objectType": "QualityConcernFlag",
    "primaryKey": "entityId"
  },
  "resolve-quality-concern": {
    "objectType": "QualityConcernFlag",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
