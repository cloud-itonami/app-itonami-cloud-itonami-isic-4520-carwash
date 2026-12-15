import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitEffluentAssessment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessmentId: {
      displayName: 'AssessmentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    chemicalOxygenDemand: {
      displayName: 'ChemicalOxygenDemand';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    compliant: {
      displayName: 'Compliant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    jurisdiction: {
      displayName: 'Jurisdiction';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    phLevel: {
      displayName: 'PhLevel';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    totalNitrogen: {
      displayName: 'TotalNitrogen';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Records a new effluent assessment with measured water quality parameters and compliance determination.
   */
  export interface Params {
    readonly assessmentId: ActionParam.PrimitiveType<'string'>;

    readonly chemicalOxygenDemand?: ActionParam.PrimitiveType<'double'> | null;

    readonly compliant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jurisdiction: ActionParam.PrimitiveType<'string'>;

    readonly phLevel: ActionParam.PrimitiveType<'double'>;

    readonly totalNitrogen?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a new effluent assessment with measured water quality parameters and compliance determination.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitEffluentAssessment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitEffluentAssessment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a new effluent assessment with measured water quality parameters and compliance determination.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assessmentId
 * @param {ActionParam.PrimitiveType<"double">} [chemicalOxygenDemand]
 * @param {ActionParam.PrimitiveType<"boolean">} [compliant]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} jurisdiction
 * @param {ActionParam.PrimitiveType<"double">} phLevel
 * @param {ActionParam.PrimitiveType<"double">} [totalNitrogen]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitEffluentAssessment extends ActionDefinition<submitEffluentAssessment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitEffluentAssessment';
    description: 'Records a new effluent assessment with measured water quality parameters and compliance determination.';
    displayName: 'Submit Effluent Assessment';
    modifiedEntities: {
      EffluentAssessment: {
        created: true;
        modified: false;
      };
    };
    parameters: submitEffluentAssessment.ParamsDefinition;
    rid: 'ri.action.submit-effluent-assessment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-effluent-assessment';

    signatures: submitEffluentAssessment.Signatures;
  };
  apiName: 'submitEffluentAssessment';
  type: 'action';
  unsanitizedApiName: 'submit-effluent-assessment';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitEffluentAssessment: submitEffluentAssessment = {
  apiName: 'submitEffluentAssessment',
  type: 'action',
  unsanitizedApiName: 'submit-effluent-assessment',
  osdkMetadata: $osdkMetadata,
};
