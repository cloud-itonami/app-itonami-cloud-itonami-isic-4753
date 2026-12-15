import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-4753 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objFlooringSaleTransaction = defineObject({
  apiName: "FlooringSaleTransaction",
  displayName: "Flooring Sale Transaction",
  pluralDisplayName: "Flooring Sale Transactions",
  description: "A logged retail sale of carpets, rugs, vinyl/laminate/hardwood flooring, wallpaper, or related coverings in a specialized store.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    transactionCode: str(),
    totalAmount: dbl(),
    saleTimestamp: ts(),
    isReturn: bool(),
    storeLocation: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFlooringInventoryItem = defineObject({
  apiName: "FlooringInventoryItem",
  displayName: "Flooring Inventory Item",
  pluralDisplayName: "Flooring Inventory Items",
  description: "A stocked flooring or covering product tracked in the store's inventory system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    skuCode: str(),
    productCategory: str(),
    quantityOnHand: int(),
    unitPrice: dbl(),
    lastRestockTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInstallationSchedule = defineObject({
  apiName: "InstallationSchedule",
  displayName: "Installation Schedule",
  pluralDisplayName: "Installation Schedules",
  description: "A scheduled appointment for coordinating installation of flooring products purchased at the store.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scheduledDate: ts(),
    assignedInstallerId: str(),
    status: str(),
    estimatedDurationMinutes: int(),
    isCompleted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVendorSupplyOrder = defineObject({
  apiName: "VendorSupplyOrder",
  displayName: "Vendor Supply Order",
  pluralDisplayName: "Vendor Supply Orders",
  description: "A purchase order placed with a registered flooring-material vendor to replenish store inventory.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vendorId: str(),
    orderDate: ts(),
    totalCost: dbl(),
    isFulfilled: bool(),
    expectedDeliveryDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQualityConcernFlag = defineObject({
  apiName: "QualityConcernFlag",
  displayName: "Quality Concern Flag",
  pluralDisplayName: "Quality Concern Flags",
  description: "A flagged quality issue or customer complaint related to flooring products or installation services.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    concernType: str(),
    severityLevel: int(),
    reportedTimestamp: ts(),
    isResolved: bool(),
    resolutionNotes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStoreOperatorProfile = defineObject({
  apiName: "StoreOperatorProfile",
  displayName: "Store Operator Profile",
  pluralDisplayName: "Store Operator Profiles",
  description: "An operator profile representing a qualified individual or entity authorized to run the flooring-retail operations actor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorName: str(),
    licenseNumber: str(),
    registrationTimestamp: ts(),
    isActive: bool(),
    regionCode: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSaleContainsInventoryItem = defineLink({
  apiName: "saleContainsInventoryItem",
  one: {
    object: objFlooringSaleTransaction,
    metadata: {
      apiName: "inventoryItems",
      displayName: "inventoryItems",
      pluralDisplayName: "inventoryItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFlooringInventoryItem,
    metadata: {
      apiName: "saleTransactions",
      displayName: "saleTransactions",
      pluralDisplayName: "saleTransactions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSaleTriggersInstallation = defineLink({
  apiName: "saleTriggersInstallation",
  one: {
    object: objFlooringSaleTransaction,
    metadata: {
      apiName: "installationSchedules",
      displayName: "installationSchedules",
      pluralDisplayName: "installationSchedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInstallationSchedule,
    metadata: {
      apiName: "saleTransaction",
      displayName: "saleTransaction",
      pluralDisplayName: "saleTransaction",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInventoryItemReplenishedBy = defineLink({
  apiName: "inventoryItemReplenishedBy",
  one: {
    object: objFlooringInventoryItem,
    metadata: {
      apiName: "supplyOrders",
      displayName: "supplyOrders",
      pluralDisplayName: "supplyOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVendorSupplyOrder,
    metadata: {
      apiName: "inventoryItem",
      displayName: "inventoryItem",
      pluralDisplayName: "inventoryItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInstallationScheduleHasConcern = defineLink({
  apiName: "installationScheduleHasConcern",
  one: {
    object: objInstallationSchedule,
    metadata: {
      apiName: "qualityConcernFlags",
      displayName: "qualityConcernFlags",
      pluralDisplayName: "qualityConcernFlags",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQualityConcernFlag,
    metadata: {
      apiName: "installationSchedule",
      displayName: "installationSchedule",
      pluralDisplayName: "installationSchedule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStoreOperatorManages = defineLink({
  apiName: "storeOperatorManages",
  one: {
    object: objStoreOperatorProfile,
    metadata: {
      apiName: "managedSaleTransactions",
      displayName: "managedSaleTransactions",
      pluralDisplayName: "managedSaleTransactions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFlooringSaleTransaction,
    metadata: {
      apiName: "storeOperator",
      displayName: "storeOperator",
      pluralDisplayName: "storeOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogFlooringSale = defineCreateObjectAction({
  objectType: objFlooringSaleTransaction,
  apiName: "log-flooring-sale",
  displayName: "Log Flooring Sale",
  description: "Record a new retail sale transaction including product details, amount, and timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    transactionCode: reqStr(),
    totalAmount: reqDbl(),
    saleTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateInventoryLevel = defineCreateObjectAction({
  objectType: objFlooringInventoryItem,
  apiName: "update-inventory-level",
  displayName: "Update Inventory Level",
  description: "Adjust the quantity on hand for a flooring inventory item after a sale, return, or restock.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    skuCode: reqStr(),
    productCategory: reqStr(),
    quantityOnHand: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleInstallation = defineCreateObjectAction({
  objectType: objInstallationSchedule,
  apiName: "schedule-installation",
  displayName: "Schedule Installation",
  description: "Create or update an installation appointment linked to a flooring sale.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scheduledDate: reqTs(),
    assignedInstallerId: reqStr(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPlaceVendorOrder = defineCreateObjectAction({
  objectType: objVendorSupplyOrder,
  apiName: "place-vendor-order",
  displayName: "Place Vendor Order",
  description: "Initiate a new supply order to a registered flooring-material vendor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vendorId: reqStr(),
    orderDate: reqTs(),
    totalCost: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagQualityConcern = defineCreateObjectAction({
  objectType: objQualityConcernFlag,
  apiName: "flag-quality-concern",
  displayName: "Flag Quality Concern",
  description: "Raise a quality concern flag for a product defect, installation issue, or delivery damage.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernType: reqStr(),
    severityLevel: reqInt(),
    reportedTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveQualityConcern = defineCreateObjectAction({
  objectType: objQualityConcernFlag,
  apiName: "resolve-quality-concern",
  displayName: "Resolve Quality Concern",
  description: "Mark a quality concern as resolved and record resolution notes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernType: reqStr(),
    severityLevel: reqInt(),
    reportedTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
