export const REPO_FULL_NAME = "cloud-itonami/app-itonami-github" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-github-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamigithubregistry" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiGithub" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami GitHub Registry Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the Itonami GitHub application registry, covering project registration, Kotoba type definitions, migration artifacts, governance ownership, validation suites, and appview configu" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "itonamiGithubRegistryToRepositoryAnchor",
    "fromObject": "ProjectRegistry",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "itonamiGithubRegistryToCanonicalParent",
    "fromObject": "ProjectRegistry",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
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
  "GovernanceOwner": "entityId",
  "RegistryTestSuite": "entityId",
  "AppviewConfig": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "sync-project-registry": {
    "objectType": "ProjectRegistry",
    "primaryKey": "entityId"
  },
  "register-kotoba-type": {
    "objectType": "KotobaTypeDefinition",
    "primaryKey": "entityId"
  },
  "promote-migration-wave": {
    "objectType": "MigrationArtifact",
    "primaryKey": "entityId"
  },
  "assign-governance-owner": {
    "objectType": "GovernanceOwner",
    "primaryKey": "entityId"
  },
  "run-validation-suite": {
    "objectType": "RegistryTestSuite",
    "primaryKey": "entityId"
  },
  "update-appview-execution-mode": {
    "objectType": "AppviewConfig",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
