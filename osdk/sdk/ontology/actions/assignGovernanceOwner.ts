import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignGovernanceOwner {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    lastReviewAt: {
      displayName: 'LastReviewAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ownedProjectCount: {
      displayName: 'OwnedProjectCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    ownerName: {
      displayName: 'OwnerName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reviewCadenceDays: {
      displayName: 'ReviewCadenceDays';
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
   * Assign or reassign a governance owner to a project registry entry.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastReviewAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ownedProjectCount: ActionParam.PrimitiveType<'integer'>;

    readonly ownerName: ActionParam.PrimitiveType<'string'>;

    readonly reviewCadenceDays: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assign or reassign a governance owner to a project registry entry.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignGovernanceOwner.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignGovernanceOwner.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assign or reassign a governance owner to a project registry entry.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastReviewAt]
 * @param {ActionParam.PrimitiveType<"integer">} ownedProjectCount
 * @param {ActionParam.PrimitiveType<"string">} ownerName
 * @param {ActionParam.PrimitiveType<"integer">} reviewCadenceDays
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assignGovernanceOwner extends ActionDefinition<assignGovernanceOwner.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignGovernanceOwner';
    description: 'Assign or reassign a governance owner to a project registry entry.';
    displayName: 'Assign Governance Owner';
    modifiedEntities: {
      GovernanceOwner: {
        created: true;
        modified: false;
      };
    };
    parameters: assignGovernanceOwner.ParamsDefinition;
    rid: 'ri.action.assign-governance-owner';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-governance-owner';

    signatures: assignGovernanceOwner.Signatures;
  };
  apiName: 'assignGovernanceOwner';
  type: 'action';
  unsanitizedApiName: 'assign-governance-owner';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignGovernanceOwner: assignGovernanceOwner = {
  apiName: 'assignGovernanceOwner',
  type: 'action',
  unsanitizedApiName: 'assign-governance-owner',
  osdkMetadata: $osdkMetadata,
};
