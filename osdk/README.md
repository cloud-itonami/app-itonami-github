<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-github — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-github-v1`
- **Display Name**: Itonami GitHub Registry Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiGithubRegistryToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiGithubRegistryToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ProjectRegistry` (PK: `entityId`) — A registered Itonami project entry within the GitHub application registry, tracking lifecycle state and wave assignment.
- `KotobaTypeDefinition` (PK: `entityId`) — A Kotoba S-form type definition used for ontology object classification and validation within the Itonami system.
- `MigrationArtifact` (PK: `entityId`) — A migration artifact tracking the state and progress of a project migration between waves.
- `GovernanceOwner` (PK: `entityId`) — An accountable governance owner responsible for oversight of one or more registry artifacts.
- `RegistryTestSuite` (PK: `entityId`) — A validation test suite that verifies registry integrity, Kotoba type conformance, and migration artifact consistency.
- `AppviewConfig` (PK: `entityId`) — Configuration artifact for the Itonami appview layer, controlling how registry data is surfaced to consumers.
