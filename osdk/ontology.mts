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

export const objProjectRegistry = defineObject({
  apiName: "ProjectRegistry",
  displayName: "Project Registry",
  pluralDisplayName: "Project Registrys",
  description: "A registered Itonami project entry within the GitHub application registry, tracking lifecycle state and wave assignment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    projectName: str(),
    wave: int(),
    category: str(),
    language: str(),
    registrySyncedAt: ts(),
    isActive: bool(),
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

export const objKotobaTypeDefinition = defineObject({
  apiName: "KotobaTypeDefinition",
  displayName: "Kotoba Type Definition",
  pluralDisplayName: "Kotoba Type Definitions",
  description: "A Kotoba S-form type definition used for ontology object classification and validation within the Itonami system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    typeName: str(),
    schemaVersion: str(),
    isRegistered: bool(),
    registeredAt: ts(),
    fieldCount: int(),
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

export const objMigrationArtifact = defineObject({
  apiName: "MigrationArtifact",
  displayName: "Migration Artifact",
  pluralDisplayName: "Migration Artifacts",
  description: "A migration artifact tracking the state and progress of a project migration between waves.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceWave: int(),
    targetWave: int(),
    status: str(),
    startedAt: ts(),
    completedAt: ts(),
    isBlocking: bool(),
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

export const objGovernanceOwner = defineObject({
  apiName: "GovernanceOwner",
  displayName: "Governance Owner",
  pluralDisplayName: "Governance Owners",
  description: "An accountable governance owner responsible for oversight of one or more registry artifacts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ownerName: str(),
    teamAffiliation: str(),
    assignedAt: ts(),
    escalationLevel: int(),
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

export const objRegistryTestSuite = defineObject({
  apiName: "RegistryTestSuite",
  displayName: "Registry Test Suite",
  pluralDisplayName: "Registry Test Suites",
  description: "A validation test suite that verifies registry integrity, Kotoba type conformance, and migration artifact consistency.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    suiteName: str(),
    totalTests: int(),
    passRate: dbl(),
    lastRunAt: ts(),
    isAdmissionGate: bool(),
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

export const objAppviewConfig = defineObject({
  apiName: "AppviewConfig",
  displayName: "Appview Configuration",
  pluralDisplayName: "Appview Configurations",
  description: "Configuration artifact for the Itonami appview layer, controlling how registry data is surfaced to consumers.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    viewName: str(),
    statusLabel: str(),
    domainRef: str(),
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
      apiName: "projectRegistry",
      displayName: "projectRegistry",
      pluralDisplayName: "projectRegistry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectUsesKotobaType = defineLink({
  apiName: "projectUsesKotobaType",
  one: {
    object: objProjectRegistry,
    metadata: {
      apiName: "kotobaTypeDefinitions",
      displayName: "kotobaTypeDefinitions",
      pluralDisplayName: "kotobaTypeDefinitions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaTypeDefinition,
    metadata: {
      apiName: "projectRegistry",
      displayName: "projectRegistry",
      pluralDisplayName: "projectRegistry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernanceOwnerOverseesProject = defineLink({
  apiName: "governanceOwnerOverseesProject",
  one: {
    object: objGovernanceOwner,
    metadata: {
      apiName: "overseenProjects",
      displayName: "overseenProjects",
      pluralDisplayName: "overseenProjects",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProjectRegistry,
    metadata: {
      apiName: "governanceOwner",
      displayName: "governanceOwner",
      pluralDisplayName: "governanceOwner",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTestSuiteValidatesProject = defineLink({
  apiName: "testSuiteValidatesProject",
  one: {
    object: objRegistryTestSuite,
    metadata: {
      apiName: "validatedProjects",
      displayName: "validatedProjects",
      pluralDisplayName: "validatedProjects",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProjectRegistry,
    metadata: {
      apiName: "testSuite",
      displayName: "testSuite",
      pluralDisplayName: "testSuite",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAppviewConfigGovernsProject = defineLink({
  apiName: "appviewConfigGovernsProject",
  one: {
    object: objAppviewConfig,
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
      apiName: "appviewConfig",
      displayName: "appviewConfig",
      pluralDisplayName: "appviewConfig",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiGithubRegistryToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiGithubRegistryGovernedRecords",
      displayName: "itonamiGithubRegistryGovernedRecords",
      pluralDisplayName: "itonamiGithubRegistryGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProjectRegistry,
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
  apiName: "itonamiGithubRegistryToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiGithubRegistryDomainItems",
      displayName: "itonamiGithubRegistryDomainItems",
      pluralDisplayName: "itonamiGithubRegistryDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProjectRegistry,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionSyncProjectRegistry = defineCreateObjectAction({
  objectType: objProjectRegistry,
  apiName: "sync-project-registry",
  displayName: "Sync Project Registry",
  description: "Synchronizes a project entry into the Itonami GitHub registry, updating wave assignment and active status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    projectName: reqStr(),
    wave: reqInt(),
    category: reqStr(),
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
  description: "Registers a new Kotoba S-form type definition in the registry and marks it as registered.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    typeName: reqStr(),
    schemaVersion: reqStr(),
    isRegistered: reqBool(),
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
  description: "Advances a migration artifact from pending to in-progress or completed state, updating wave progression.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceWave: reqInt(),
    targetWave: reqInt(),
    status: reqStr(),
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
  description: "Assigns or updates governance ownership for a project registry entry, setting escalation level.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ownerName: reqStr(),
    teamAffiliation: reqStr(),
    assignedAt: reqTs(),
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
  description: "Executes the registry test suite and updates pass rate and last run timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    suiteName: reqStr(),
    totalTests: reqInt(),
    passRate: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateAppviewExecutionMode = defineCreateObjectAction({
  objectType: objAppviewConfig,
  apiName: "update-appview-execution-mode",
  displayName: "Update Appview Execution Mode",
  description: "Updates the execution mode and egress posture for an appview configuration, binding validation digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    viewName: reqStr(),
    statusLabel: reqStr(),
    domainRef: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
