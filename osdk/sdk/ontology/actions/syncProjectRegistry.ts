import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace syncProjectRegistry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    category: {
      displayName: 'Category';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastSyncedAt: {
      displayName: 'LastSyncedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    primaryLanguage: {
      displayName: 'PrimaryLanguage';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repoSlug: {
      displayName: 'RepoSlug';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    wave: {
      displayName: 'Wave';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Trigger a synchronization of the project registry entry against the upstream GitHub repository, updating metadata and lastSyncedAt timestamp.
   */
  export interface Params {
    readonly category: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastSyncedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly primaryLanguage?: ActionParam.PrimitiveType<'string'> | null;

    readonly repoSlug: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly wave: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Trigger a synchronization of the project registry entry against the upstream GitHub repository, updating metadata and lastSyncedAt timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: syncProjectRegistry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<syncProjectRegistry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Trigger a synchronization of the project registry entry against the upstream GitHub repository, updating metadata and lastSyncedAt timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} category
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSyncedAt]
 * @param {ActionParam.PrimitiveType<"string">} [primaryLanguage]
 * @param {ActionParam.PrimitiveType<"string">} repoSlug
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} wave
 */
export interface syncProjectRegistry extends ActionDefinition<syncProjectRegistry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'syncProjectRegistry';
    description: 'Trigger a synchronization of the project registry entry against the upstream GitHub repository, updating metadata and lastSyncedAt timestamp.';
    displayName: 'Sync Project Registry';
    modifiedEntities: {
      ProjectRegistry: {
        created: true;
        modified: false;
      };
    };
    parameters: syncProjectRegistry.ParamsDefinition;
    rid: 'ri.action.sync-project-registry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'sync-project-registry';

    signatures: syncProjectRegistry.Signatures;
  };
  apiName: 'syncProjectRegistry';
  type: 'action';
  unsanitizedApiName: 'sync-project-registry';
  osdkMetadata: typeof $osdkMetadata;
}

export const syncProjectRegistry: syncProjectRegistry = {
  apiName: 'syncProjectRegistry',
  type: 'action',
  unsanitizedApiName: 'sync-project-registry',
  osdkMetadata: $osdkMetadata,
};
