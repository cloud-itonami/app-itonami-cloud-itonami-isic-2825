import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objProductionBatch = defineObject({
  apiName: "ProductionBatch",
  displayName: "Production Batch",
  pluralDisplayName: "Production Batchs",
  description: "A single manufacturing batch of food/beverage/tobacco processing machinery (mixers, filling machines, packaging machines, bottling lines, tobacco processing machines) tracked throu",
  primaryKeyPropertyApiName: "batchId",
  titlePropertyApiName: "batchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    batchId: str(),
    productType: str(),
    loadRunSpeed: dbl(),
    quantity: int(),
    defectRate: dbl(),
    startedAt: ts(),
    completedAt: ts(),
    maintenanceId: str(),
    concernId: str(),
    operatorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEquipmentMaintenanceRecord = defineObject({
  apiName: "EquipmentMaintenanceRecord",
  displayName: "Equipment Maintenance Record",
  pluralDisplayName: "Equipment Maintenance Records",
  description: "A scheduled or completed maintenance event for assembly, test-bench, or plant equipment used in machinery manufacturing.",
  primaryKeyPropertyApiName: "maintenanceId",
  titlePropertyApiName: "maintenanceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    maintenanceId: str(),
    equipmentId: str(),
    maintenanceType: str(),
    scheduledAt: ts(),
    completedAt: ts(),
    isOverdue: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyConcern = defineObject({
  apiName: "SafetyConcern",
  displayName: "Safety Concern",
  pluralDisplayName: "Safety Concerns",
  description: "A flagged safety issue related to worker safety, mechanical safety, or food-contact-material compliance during machinery manufacturing.",
  primaryKeyPropertyApiName: "concernId",
  titlePropertyApiName: "concernId",
  implementsInterfaces: interfaceMapping,
  properties: {
    concernId: str(),
    severity: str(),
    category: str(),
    description: str(),
    reportedAt: ts(),
    resolvedAt: ts(),
    isResolved: bool(),
    entryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShipmentOrder = defineObject({
  apiName: "ShipmentOrder",
  displayName: "Shipment Order",
  pluralDisplayName: "Shipment Orders",
  description: "An outbound shipment coordination record for finished machinery products leaving the plant.",
  primaryKeyPropertyApiName: "shipmentId",
  titlePropertyApiName: "shipmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    shipmentId: str(),
    destination: str(),
    carrier: str(),
    shippedAt: ts(),
    isDelivered: bool(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPlantOperator = defineObject({
  apiName: "PlantOperator",
  displayName: "Plant Operator",
  pluralDisplayName: "Plant Operators",
  description: "A qualified human operator responsible for running the plant operations coordination actor and managing production records.",
  primaryKeyPropertyApiName: "operatorId",
  titlePropertyApiName: "operatorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operatorId: str(),
    displayName: str(),
    certificationLevel: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only immutable record in the plant operations audit ledger, capturing state transitions and decisions made by the Governor.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    actionName: str(),
    recordedAt: ts(),
    payloadHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBatchContainsUnit = defineLink({
  apiName: "batchContainsUnit",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "shipmentOrders",
      displayName: "shipmentOrders",
      pluralDisplayName: "shipmentOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShipmentOrder,
    metadata: {
      apiName: "productionBatch",
      displayName: "productionBatch",
      pluralDisplayName: "productionBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkEquipmentMaintainsBatch = defineLink({
  apiName: "equipmentMaintainsBatch",
  one: {
    object: objEquipmentMaintenanceRecord,
    metadata: {
      apiName: "productionBatches",
      displayName: "productionBatches",
      pluralDisplayName: "productionBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionBatch,
    metadata: {
      apiName: "maintenanceRecord",
      displayName: "maintenanceRecord",
      pluralDisplayName: "maintenanceRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "maintenanceId",
});

export const linkConcernAffectsBatch = defineLink({
  apiName: "concernAffectsBatch",
  one: {
    object: objSafetyConcern,
    metadata: {
      apiName: "productionBatches",
      displayName: "productionBatches",
      pluralDisplayName: "productionBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionBatch,
    metadata: {
      apiName: "safetyConcern",
      displayName: "safetyConcern",
      pluralDisplayName: "safetyConcern",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "concernId",
});

export const linkOperatorManagesBatch = defineLink({
  apiName: "operatorManagesBatch",
  one: {
    object: objPlantOperator,
    metadata: {
      apiName: "productionBatches",
      displayName: "productionBatches",
      pluralDisplayName: "productionBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionBatch,
    metadata: {
      apiName: "managingOperator",
      displayName: "managingOperator",
      pluralDisplayName: "managingOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operatorId",
});

export const linkLedgerRecordsConcern = defineLink({
  apiName: "ledgerRecordsConcern",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "safetyConcerns",
      displayName: "safetyConcerns",
      pluralDisplayName: "safetyConcerns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyConcern,
    metadata: {
      apiName: "ledgerEntry",
      displayName: "ledgerEntry",
      pluralDisplayName: "ledgerEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entryId",
});

export const actionLogProductionBatch = defineCreateObjectAction({
  objectType: objProductionBatch,
  apiName: "log-production-batch",
  displayName: "Log Production Batch",
  description: "Create or update a production batch record with product-type, load-run-speed, quantity, and defect-rate data.",
  status: "active",
  parameterConfiguration: {
    batchId: reqStr(),
    productType: reqStr(),
    loadRunSpeed: reqDbl(),
    quantity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleEquipmentMaintenance = defineCreateObjectAction({
  objectType: objEquipmentMaintenanceRecord,
  apiName: "schedule-equipment-maintenance",
  displayName: "Schedule Equipment Maintenance",
  description: "Create a new maintenance schedule entry for assembly, test-bench, or plant equipment.",
  status: "active",
  parameterConfiguration: {
    maintenanceId: reqStr(),
    equipmentId: reqStr(),
    maintenanceType: reqStr(),
    scheduledAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcern,
  apiName: "flag-safety-concern",
  displayName: "Flag Safety Concern",
  description: "Raise a new safety concern flagging worker-safety, mechanical-safety, or food-contact-material-compliance issues.",
  status: "active",
  parameterConfiguration: {
    concernId: reqStr(),
    severity: reqStr(),
    category: reqStr(),
    description: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchShipmentOrder = defineCreateObjectAction({
  objectType: objShipmentOrder,
  apiName: "dispatch-shipment-order",
  displayName: "Dispatch Shipment Order",
  description: "Initiate an outbound shipment for finished machinery products and assign a carrier.",
  status: "active",
  parameterConfiguration: {
    shipmentId: reqStr(),
    destination: reqStr(),
    carrier: reqStr(),
    shippedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Append an immutable entry to the plant operations audit ledger recording a state transition or decision.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    actionName: reqStr(),
    recordedAt: reqTs(),
    payloadHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcern,
  apiName: "resolve-safety-concern",
  displayName: "Resolve Safety Concern",
  description: "Mark a safety concern as resolved and record the resolution timestamp.",
  status: "active",
  parameterConfiguration: {
    concernId: reqStr(),
    severity: reqStr(),
    category: reqStr(),
    description: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
