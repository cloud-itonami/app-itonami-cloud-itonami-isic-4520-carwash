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

export const objWashTicket = defineObject({
  apiName: "WashTicket",
  displayName: "Wash Ticket",
  pluralDisplayName: "Wash Tickets",
  description: "A customer-initiated wash service request that tracks the lifecycle from intake to vehicle return.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ticketId: str(),
    vehiclePlate: str(),
    serviceTier: str(),
    intakeTimestamp: ts(),
    status: str(),
    estimatedCost: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWashPhase = defineObject({
  apiName: "WashPhase",
  displayName: "Wash Phase",
  pluralDisplayName: "Wash Phases",
  description: "A discrete stage in the wash process (pre-rinse, foam, brush, rinse, dry, polish) with timing and quality metrics.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseId: str(),
    phaseName: str(),
    startedAt: ts(),
    completedAt: ts(),
    durationSeconds: int(),
    qualityScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEffluentAssessment = defineObject({
  apiName: "EffluentAssessment",
  displayName: "Effluent Assessment",
  pluralDisplayName: "Effluent Assessments",
  description: "Per-jurisdiction environmental compliance assessment of wash discharge water quality.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentId: str(),
    jurisdiction: str(),
    phLevel: dbl(),
    chemicalOxygenDemand: dbl(),
    totalNitrogen: dbl(),
    compliant: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDischargePermit = defineObject({
  apiName: "DischargePermit",
  displayName: "Discharge Permit",
  pluralDisplayName: "Discharge Permits",
  description: "A regulatory permit authorizing wash water discharge under specific jurisdictional conditions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    permitId: str(),
    permitNumber: str(),
    issuedAt: ts(),
    expiresAt: ts(),
    jurisdiction: str(),
    active: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWashBay = defineObject({
  apiName: "WashBay",
  displayName: "Wash Bay",
  pluralDisplayName: "Wash Bays",
  description: "A physical wash bay facility with equipment, capacity, and operational status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bayId: str(),
    bayName: str(),
    capacityVehiclesPerHour: int(),
    status: str(),
    lastMaintenanceAt: ts(),
    active: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperator = defineObject({
  apiName: "Operator",
  displayName: "Wash Operator",
  pluralDisplayName: "Wash Operators",
  description: "A certified wash bay operator with credentials, training records, and assignment history.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorId: str(),
    operatorName: str(),
    certificationLevel: str(),
    certifiedAt: ts(),
    totalPhasesCompleted: int(),
    active: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTicketHasPhases = defineLink({
  apiName: "ticketHasPhases",
  one: {
    object: objWashTicket,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWashPhase,
    metadata: {
      apiName: "ticket",
      displayName: "ticket",
      pluralDisplayName: "ticket",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTicketRequiresPermit = defineLink({
  apiName: "ticketRequiresPermit",
  one: {
    object: objWashTicket,
    metadata: {
      apiName: "requiredPermits",
      displayName: "requiredPermits",
      pluralDisplayName: "requiredPermits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDischargePermit,
    metadata: {
      apiName: "tickets",
      displayName: "tickets",
      pluralDisplayName: "tickets",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWashBayHostsPhases = defineLink({
  apiName: "washBayHostsPhases",
  one: {
    object: objWashBay,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWashPhase,
    metadata: {
      apiName: "washBay",
      displayName: "washBay",
      pluralDisplayName: "washBay",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorPerformsPhases = defineLink({
  apiName: "operatorPerformsPhases",
  one: {
    object: objOperator,
    metadata: {
      apiName: "performedPhases",
      displayName: "performedPhases",
      pluralDisplayName: "performedPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWashPhase,
    metadata: {
      apiName: "operators",
      displayName: "operators",
      pluralDisplayName: "operators",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWashBayGeneratesAssessments = defineLink({
  apiName: "washBayGeneratesAssessments",
  one: {
    object: objWashBay,
    metadata: {
      apiName: "assessments",
      displayName: "assessments",
      pluralDisplayName: "assessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEffluentAssessment,
    metadata: {
      apiName: "washBay",
      displayName: "washBay",
      pluralDisplayName: "washBay",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCreateWashTicket = defineCreateObjectAction({
  objectType: objWashTicket,
  apiName: "create-wash-ticket",
  displayName: "Create Wash Ticket",
  description: "Creates a new wash ticket at intake, capturing vehicle details, service tier, and customer information.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ticketId: reqStr(),
    vehiclePlate: reqStr(),
    serviceTier: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceWashPhase = defineCreateObjectAction({
  objectType: objWashPhase,
  apiName: "advance-wash-phase",
  displayName: "Advance Wash Phase",
  description: "Transitions a wash phase from in-progress to completed, recording timing and quality metrics.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseId: reqStr(),
    phaseName: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitEffluentAssessment = defineCreateObjectAction({
  objectType: objEffluentAssessment,
  apiName: "submit-effluent-assessment",
  displayName: "Submit Effluent Assessment",
  description: "Records a new effluent assessment with measured water quality parameters and compliance determination.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assessmentId: reqStr(),
    jurisdiction: reqStr(),
    phLevel: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenewDischargePermit = defineCreateObjectAction({
  objectType: objDischargePermit,
  apiName: "renew-discharge-permit",
  displayName: "Renew Discharge Permit",
  description: "Extends the expiration date of an active discharge permit for continued regulatory compliance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    permitId: reqStr(),
    permitNumber: reqStr(),
    issuedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignOperatorToBay = defineCreateObjectAction({
  objectType: objWashBay,
  apiName: "assign-operator-to-bay",
  displayName: "Assign Operator to Bay",
  description: "Assigns a certified operator to a wash bay for the current operational shift.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bayId: reqStr(),
    bayName: reqStr(),
    capacityVehiclesPerHour: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
