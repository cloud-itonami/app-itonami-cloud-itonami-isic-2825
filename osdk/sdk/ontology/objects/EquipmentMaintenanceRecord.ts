import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProductionBatch } from './ProductionBatch.js';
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

export namespace EquipmentMaintenanceRecord {
  export type PropertyKeys =
    | 'completedAt'
    | 'createdAt'
    | 'egressPermitted'
    | 'equipmentId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isOverdue'
    | 'maintenanceId'
    | 'maintenanceType'
    | 'scheduledAt'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly productionBatches: ProductionBatch.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CompletedAt'
     */
    readonly completedAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'EquipmentId'
     */
    readonly equipmentId: $PropType['string'] | undefined;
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
     *   display name: 'IsOverdue'
     */
    readonly isOverdue: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaintenanceId'
     */
    readonly maintenanceId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'MaintenanceType'
     */
    readonly maintenanceType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScheduledAt'
     */
    readonly scheduledAt: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<EquipmentMaintenanceRecord, EquipmentMaintenanceRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EquipmentMaintenanceRecord.Props = keyof EquipmentMaintenanceRecord.Props,
  > = $Osdk.Instance<EquipmentMaintenanceRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EquipmentMaintenanceRecord.Props = keyof EquipmentMaintenanceRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface EquipmentMaintenanceRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'EquipmentMaintenanceRecord';
  primaryKeyApiName: 'maintenanceId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: EquipmentMaintenanceRecord.ObjectSet;
    props: EquipmentMaintenanceRecord.Props;
    linksType: EquipmentMaintenanceRecord.Links;
    strictProps: EquipmentMaintenanceRecord.StrictProps;
    requiredProps: 'maintenanceId';
    apiName: 'EquipmentMaintenanceRecord';
    description: 'A scheduled or completed maintenance event for assembly, test-bench, or plant equipment used in machinery manufacturing.';
    displayName: 'Equipment Maintenance Record';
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
      productionBatches: $ObjectMetadata.Link<ProductionBatch, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'maintenanceId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CompletedAt'
       */
      completedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'EquipmentId'
       */
      equipmentId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsOverdue'
       */
      isOverdue: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaintenanceId'
       */
      maintenanceId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaintenanceType'
       */
      maintenanceType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScheduledAt'
       */
      scheduledAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.EquipmentMaintenanceRecord';
    status: 'ACTIVE';
    titleProperty: 'maintenanceId';
    type: 'object';
    visibility: undefined;
  };
}

export const EquipmentMaintenanceRecord = {
  type: 'object',
  apiName: 'EquipmentMaintenanceRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'maintenanceId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.EquipmentMaintenanceRecord',
  },
} satisfies EquipmentMaintenanceRecord & { internalDoNotUseMetadata: { rid: string } } as EquipmentMaintenanceRecord;
