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
  description: "Common governed interface for cloud-itonami/app-itonami-github under ADR-2608130100 and ADR-0093.",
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

export const objProjectRegistry = defineObject({
  apiName: "ProjectRegistry",
  displayName: "Project Registry",
  pluralDisplayName: "Project Registrys",
  description: "A registered GitHub project tracked by the Itonami platform, containing metadata about the repository and its governance state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    repoSlug: str(),
    wave: int(),
    category: str(),
    primaryLanguage: str(),
    lastSyncedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaTypeDefinition = defineObject({
  apiName: "KotobaTypeDefinition",
  displayName: "Kotoba Type Definition",
  pluralDisplayName: "Kotoba Type Definitions",
  description: "An S-form type definition within the Kotoba schema system, used to model domain entities for the Itonami platform.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    typeName: str(),
    schemaVersion: str(),
    fieldCount: int(),
    isAbstract: bool(),
    definedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationArtifact = defineObject({
  apiName: "MigrationArtifact",
  displayName: "Migration Artifact",
  pluralDisplayName: "Migration Artifacts",
  description: "A migration tracking record (EDN or TODO) that governs the transition of a project between waves.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactType: str(),
    sourceWave: int(),
    targetWave: int(),
    isBlocking: bool(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAppviewConfig = defineObject({
  apiName: "AppviewConfig",
  displayName: "Appview Configuration",
  pluralDisplayName: "Appview Configurations",
  description: "Configuration record for the appview service layer that renders GitHub project views.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    viewMode: str(),
    cacheTtlSeconds: int(),
    enableStreaming: bool(),
    deployedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceOwner = defineObject({
  apiName: "GovernanceOwner",
  displayName: "Governance Owner",
  pluralDisplayName: "Governance Owners",
  description: "An individual or team responsible for governance of one or more project registries.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ownerName: str(),
    ownedProjectCount: int(),
    reviewCadenceDays: int(),
    lastReviewAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegistryTestSuite = defineObject({
  apiName: "RegistryTestSuite",
  displayName: "Registry Test Suite",
  pluralDisplayName: "Registry Test Suites",
  description: "A test suite record that validates Kotoba type definitions and registry integrity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    suiteName: str(),
    testCount: int(),
    passRate: dbl(),
    lastRunAt: ts(),
    isCiBlocking: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProjectHasKotobaType = defineLink({
  apiName: "projectHasKotobaType",
  one: {
    object: objProjectRegistry,
    metadata: {
      apiName: "kotobaTypes",
      displayName: "kotobaTypes",
      pluralDisplayName: "kotobaTypes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaTypeDefinition,
    metadata: {
      apiName: "projectRegistries",
      displayName: "projectRegistries",
      pluralDisplayName: "projectRegistries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectHasMigration = defineLink({
  apiName: "projectHasMigration",
  one: {
    object: objProjectRegistry,
    metadata: {
      apiName: "migrationArtifacts",
      displayName: "migrationArtifacts",
      pluralDisplayName: "migrationArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMigrationArtifact,
    metadata: {
      apiName: "projectRegistries",
      displayName: "projectRegistries",
      pluralDisplayName: "projectRegistries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectUsesAppview = defineLink({
  apiName: "projectUsesAppview",
  one: {
    object: objProjectRegistry,
    metadata: {
      apiName: "appviewConfigs",
      displayName: "appviewConfigs",
      pluralDisplayName: "appviewConfigs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAppviewConfig,
    metadata: {
      apiName: "projectRegistries",
      displayName: "projectRegistries",
      pluralDisplayName: "projectRegistries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOwnerGovernsProject = defineLink({
  apiName: "ownerGovernsProject",
  one: {
    object: objGovernanceOwner,
    metadata: {
      apiName: "governedProjects",
      displayName: "governedProjects",
      pluralDisplayName: "governedProjects",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProjectRegistry,
    metadata: {
      apiName: "governingOwners",
      displayName: "governingOwners",
      pluralDisplayName: "governingOwners",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkKotobaTypeValidatedBy = defineLink({
  apiName: "kotobaTypeValidatedBy",
  one: {
    object: objKotobaTypeDefinition,
    metadata: {
      apiName: "validationSuites",
      displayName: "validationSuites",
      pluralDisplayName: "validationSuites",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegistryTestSuite,
    metadata: {
      apiName: "validatedTypes",
      displayName: "validatedTypes",
      pluralDisplayName: "validatedTypes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSyncProjectRegistry = defineCreateObjectAction({
  objectType: objProjectRegistry,
  apiName: "sync-project-registry",
  displayName: "Sync Project Registry",
  description: "Trigger a synchronization of the project registry entry against the upstream GitHub repository, updating metadata and lastSyncedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    repoSlug: reqStr(),
    wave: reqInt(),
    category: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteMigrationWave = defineCreateObjectAction({
  objectType: objMigrationArtifact,
  apiName: "promote-migration-wave",
  displayName: "Promote Migration Wave",
  description: "Mark a migration artifact as completed and advance the associated project to the next wave.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactType: reqStr(),
    sourceWave: reqInt(),
    targetWave: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterKotobaType = defineCreateObjectAction({
  objectType: objKotobaTypeDefinition,
  apiName: "register-kotoba-type",
  displayName: "Register Kotoba Type",
  description: "Create or update a Kotoba S-form type definition in the registry, validating schema compatibility.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    typeName: reqStr(),
    schemaVersion: reqStr(),
    fieldCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignGovernanceOwner = defineCreateObjectAction({
  objectType: objGovernanceOwner,
  apiName: "assign-governance-owner",
  displayName: "Assign Governance Owner",
  description: "Assign or reassign a governance owner to a project registry entry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ownerName: reqStr(),
    ownedProjectCount: reqInt(),
    reviewCadenceDays: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunValidationSuite = defineCreateObjectAction({
  objectType: objRegistryTestSuite,
  apiName: "run-validation-suite",
  displayName: "Run Validation Suite",
  description: "Execute the test suite against linked Kotoba type definitions and update pass rate and lastRunAt.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    suiteName: reqStr(),
    testCount: reqInt(),
    passRate: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
