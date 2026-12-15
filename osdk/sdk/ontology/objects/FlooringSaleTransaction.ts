import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FlooringInventoryItem } from './FlooringInventoryItem.js';
import type { InstallationSchedule } from './InstallationSchedule.js';
import type { StoreOperatorProfile } from './StoreOperatorProfile.js';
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

export namespace FlooringSaleTransaction {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isReturn'
    | 'saleTimestamp'
    | 'storeLocation'
    | 'totalAmount'
    | 'transactionCode'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly installationSchedules: InstallationSchedule.ObjectSet;
    readonly inventoryItems: FlooringInventoryItem.ObjectSet;
    readonly storeOperator: $SingleLinkAccessor<StoreOperatorProfile>;
  }

  export interface Props {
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
     *   display name: 'IsReturn'
     */
    readonly isReturn: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SaleTimestamp'
     */
    readonly saleTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StoreLocation'
     */
    readonly storeLocation: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalAmount'
     */
    readonly totalAmount: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TransactionCode'
     */
    readonly transactionCode: $PropType['string'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<FlooringSaleTransaction, FlooringSaleTransaction.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FlooringSaleTransaction.Props = keyof FlooringSaleTransaction.Props,
  > = $Osdk.Instance<FlooringSaleTransaction, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FlooringSaleTransaction.Props = keyof FlooringSaleTransaction.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FlooringSaleTransaction extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FlooringSaleTransaction';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FlooringSaleTransaction.ObjectSet;
    props: FlooringSaleTransaction.Props;
    linksType: FlooringSaleTransaction.Links;
    strictProps: FlooringSaleTransaction.StrictProps;
    requiredProps: 'entityId';
    apiName: 'FlooringSaleTransaction';
    description: 'A logged retail sale of carpets, rugs, vinyl/laminate/hardwood flooring, wallpaper, or related coverings in a specialized store.';
    displayName: 'Flooring Sale Transaction';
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
      installationSchedules: $ObjectMetadata.Link<InstallationSchedule, true>;
      inventoryItems: $ObjectMetadata.Link<FlooringInventoryItem, true>;
      storeOperator: $ObjectMetadata.Link<StoreOperatorProfile, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'IsReturn'
       */
      isReturn: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SaleTimestamp'
       */
      saleTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StoreLocation'
       */
      storeLocation: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalAmount'
       */
      totalAmount: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TransactionCode'
       */
      transactionCode: $PropertyDef<'string', 'nullable', 'single'>;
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
    };
    rid: 'ri.FlooringSaleTransaction';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const FlooringSaleTransaction = {
  type: 'object',
  apiName: 'FlooringSaleTransaction',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FlooringSaleTransaction',
  },
} satisfies FlooringSaleTransaction & { internalDoNotUseMetadata: { rid: string } } as FlooringSaleTransaction;
