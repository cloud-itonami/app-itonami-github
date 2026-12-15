import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace promoteMigrationWave {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactType: {
      displayName: 'ArtifactType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isBlocking: {
      displayName: 'IsBlocking';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sourceWave: {
      displayName: 'SourceWave';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    targetWave: {
      displayName: 'TargetWave';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
  };

  /**
   * Mark a migration artifact as completed and advance the associated project to the next wave.
   */
  export interface Params {
    readonly artifactType: ActionParam.PrimitiveType<'string'>;

    readonly completedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isBlocking?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sourceWave: ActionParam.PrimitiveType<'integer'>;

    readonly targetWave: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a migration artifact as completed and advance the associated project to the next wave.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: promoteMigrationWave.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<promoteMigrationWave.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a migration artifact as completed and advance the associated project to the next wave.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} artifactType
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isBlocking]
 * @param {ActionParam.PrimitiveType<"integer">} sourceWave
 * @param {ActionParam.PrimitiveType<"integer">} targetWave
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface promoteMigrationWave extends ActionDefinition<promoteMigrationWave.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'promoteMigrationWave';
    description: 'Mark a migration artifact as completed and advance the associated project to the next wave.';
    displayName: 'Promote Migration Wave';
    modifiedEntities: {
      MigrationArtifact: {
        created: true;
        modified: false;
      };
    };
    parameters: promoteMigrationWave.ParamsDefinition;
    rid: 'ri.action.promote-migration-wave';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'promote-migration-wave';

    signatures: promoteMigrationWave.Signatures;
  };
  apiName: 'promoteMigrationWave';
  type: 'action';
  unsanitizedApiName: 'promote-migration-wave';
  osdkMetadata: typeof $osdkMetadata;
}

export const promoteMigrationWave: promoteMigrationWave = {
  apiName: 'promoteMigrationWave',
  type: 'action',
  unsanitizedApiName: 'promote-migration-wave',
  osdkMetadata: $osdkMetadata,
};
