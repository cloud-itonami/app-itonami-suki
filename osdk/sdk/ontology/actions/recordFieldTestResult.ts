import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordFieldTestResult {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    plowingEfficiencyScore: {
      displayName: 'PlowingEfficiencyScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    testDate: {
      displayName: 'TestDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    testPassed: {
      displayName: 'TestPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    tillingDepthCm: {
      displayName: 'TillingDepthCm';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    tractorSerialNumber: {
      displayName: 'TractorSerialNumber';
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
   * Records the outcome of an on-field operational test including tilling depth and plowing efficiency metrics.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly plowingEfficiencyScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly testDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly testPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly tillingDepthCm: ActionParam.PrimitiveType<'double'>;

    readonly tractorSerialNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records the outcome of an on-field operational test including tilling depth and plowing efficiency metrics.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordFieldTestResult.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordFieldTestResult.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records the outcome of an on-field operational test including tilling depth and plowing efficiency metrics.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"double">} [plowingEfficiencyScore]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} testDate
 * @param {ActionParam.PrimitiveType<"boolean">} [testPassed]
 * @param {ActionParam.PrimitiveType<"double">} tillingDepthCm
 * @param {ActionParam.PrimitiveType<"string">} tractorSerialNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordFieldTestResult extends ActionDefinition<recordFieldTestResult.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordFieldTestResult';
    description: 'Records the outcome of an on-field operational test including tilling depth and plowing efficiency metrics.';
    displayName: 'Record Field Test Result';
    modifiedEntities: {
      FieldTestRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordFieldTestResult.ParamsDefinition;
    rid: 'ri.action.record-field-test-result';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-field-test-result';

    signatures: recordFieldTestResult.Signatures;
  };
  apiName: 'recordFieldTestResult';
  type: 'action';
  unsanitizedApiName: 'record-field-test-result';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordFieldTestResult: recordFieldTestResult = {
  apiName: 'recordFieldTestResult',
  type: 'action',
  unsanitizedApiName: 'record-field-test-result',
  osdkMetadata: $osdkMetadata,
};
