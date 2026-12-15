import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logFlooringSale {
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
    isReturn: {
      displayName: 'IsReturn';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    saleTimestamp: {
      displayName: 'SaleTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    storeLocation: {
      displayName: 'StoreLocation';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    totalAmount: {
      displayName: 'TotalAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    transactionCode: {
      displayName: 'TransactionCode';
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
  };

  /**
   * Record a new retail sale transaction including product details, amount, and timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReturn?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly saleTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly storeLocation?: ActionParam.PrimitiveType<'string'> | null;

    readonly totalAmount: ActionParam.PrimitiveType<'double'>;

    readonly transactionCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a new retail sale transaction including product details, amount, and timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logFlooringSale.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logFlooringSale.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a new retail sale transaction including product details, amount, and timestamp.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isReturn]
 * @param {ActionParam.PrimitiveType<"timestamp">} saleTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [storeLocation]
 * @param {ActionParam.PrimitiveType<"double">} totalAmount
 * @param {ActionParam.PrimitiveType<"string">} transactionCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logFlooringSale extends ActionDefinition<logFlooringSale.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logFlooringSale';
    description: 'Record a new retail sale transaction including product details, amount, and timestamp.';
    displayName: 'Log Flooring Sale';
    modifiedEntities: {
      FlooringSaleTransaction: {
        created: true;
        modified: false;
      };
    };
    parameters: logFlooringSale.ParamsDefinition;
    rid: 'ri.action.log-flooring-sale';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-flooring-sale';

    signatures: logFlooringSale.Signatures;
  };
  apiName: 'logFlooringSale';
  type: 'action';
  unsanitizedApiName: 'log-flooring-sale';
  osdkMetadata: typeof $osdkMetadata;
}

export const logFlooringSale: logFlooringSale = {
  apiName: 'logFlooringSale',
  type: 'action',
  unsanitizedApiName: 'log-flooring-sale',
  osdkMetadata: $osdkMetadata,
};
