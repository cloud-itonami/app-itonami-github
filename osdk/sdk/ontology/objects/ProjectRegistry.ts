import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { KotobaTypeDefinition } from './KotobaTypeDefinition.js';
import type { MigrationArtifact } from './MigrationArtifact.js';
import type { AppviewConfig } from './AppviewConfig.js';
import type { GovernanceOwner } from './GovernanceOwner.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ProjectRegistry {
  export type PropertyKeys =
    | 'category'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'lastSyncedAt'
    | 'primaryLanguage'
    | 'repoSlug'
    | 'updatedAt'
    | 'validationDigest'
    | 'wave';

  export interface Links {
    readonly appviewConfigs: AppviewConfig.ObjectSet;
    readonly governingOwners: $SingleLinkAccessor<GovernanceOwner>;
    readonly kotobaTypes: KotobaTypeDefinition.ObjectSet;
    readonly migrationArtifacts: MigrationArtifact.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Category'
     */
    readonly category: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastSyncedAt'
     */
    readonly lastSyncedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PrimaryLanguage'
     */
    readonly primaryLanguage: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepoSlug'
     */
    readonly repoSlug: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Wave'
     */
    readonly wave: $PropType['integer'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ProjectRegistry, ProjectRegistry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProjectRegistry.Props = keyof ProjectRegistry.Props,
  > = $Osdk.Instance<ProjectRegistry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProjectRegistry.Props = keyof ProjectRegistry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProjectRegistry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProjectRegistry';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProjectRegistry.ObjectSet;
    props: ProjectRegistry.Props;
    linksType: ProjectRegistry.Links;
    strictProps: ProjectRegistry.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ProjectRegistry';
    description: 'A registered GitHub project tracked by the Itonami platform, containing metadata about the repository and its governance state.';
    displayName: 'Project Registry';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      appviewConfigs: $ObjectMetadata.Link<AppviewConfig, true>;
      governingOwners: $ObjectMetadata.Link<GovernanceOwner, false>;
      kotobaTypes: $ObjectMetadata.Link<KotobaTypeDefinition, true>;
      migrationArtifacts: $ObjectMetadata.Link<MigrationArtifact, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Category'
       */
      category: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastSyncedAt'
       */
      lastSyncedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PrimaryLanguage'
       */
      primaryLanguage: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepoSlug'
       */
      repoSlug: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Wave'
       */
      wave: $PropertyDef<'integer', 'nullable', 'single'>;
    };
    rid: 'ri.ProjectRegistry';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProjectRegistry = {
  type: 'object',
  apiName: 'ProjectRegistry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProjectRegistry',
  },
} satisfies ProjectRegistry & { internalDoNotUseMetadata: { rid: string } } as ProjectRegistry;
