export const REPO_FULL_NAME = "cloud-itonami/app-itonami-github" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-github-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamigithubregistry" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiGithub" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami GitHub Registry Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for managing GitHub-hosted project registries, Kotoba S-form type definitions, and migration artifacts within the Itonami cloud platform." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-github-registry-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProjectRegistry": "entityId",
  "KotobaTypeDefinition": "entityId",
  "MigrationArtifact": "entityId",
  "AppviewConfig": "entityId",
  "GovernanceOwner": "entityId",
  "RegistryTestSuite": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "sync-project-registry": {
    "objectType": "ProjectRegistry",
    "primaryKey": "entityId"
  },
  "promote-migration-wave": {
    "objectType": "MigrationArtifact",
    "primaryKey": "entityId"
  },
  "register-kotoba-type": {
    "objectType": "KotobaTypeDefinition",
    "primaryKey": "entityId"
  },
  "assign-governance-owner": {
    "objectType": "GovernanceOwner",
    "primaryKey": "entityId"
  },
  "run-validation-suite": {
    "objectType": "RegistryTestSuite",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
