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
    fieldAreaHectares: {
      displayName: 'FieldAreaHectares';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hoursOperated: {
      displayName: 'HoursOperated';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    isFieldTestPassed: {
      displayName: 'IsFieldTestPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    plowDepthCm: {
      displayName: 'PlowDepthCm';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    testDate: {
      displayName: 'TestDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Updates a field test record with operational results including plow depth, hours operated, and pass/fail determination based on community-scale farming criteria.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fieldAreaHectares: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hoursOperated?: ActionParam.PrimitiveType<'double'> | null;

    readonly isFieldTestPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly plowDepthCm: ActionParam.PrimitiveType<'double'>;

    readonly testDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates a field test record with operational results including plow depth, hours operated, and pass/fail determination based on community-scale farming criteria.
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
 * Updates a field test record with operational results including plow depth, hours operated, and pass/fail determination based on community-scale farming criteria.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} fieldAreaHectares
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [hoursOperated]
 * @param {ActionParam.PrimitiveType<"boolean">} [isFieldTestPassed]
 * @param {ActionParam.PrimitiveType<"double">} plowDepthCm
 * @param {ActionParam.PrimitiveType<"timestamp">} testDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordFieldTestResult extends ActionDefinition<recordFieldTestResult.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordFieldTestResult';
    description: 'Updates a field test record with operational results including plow depth, hours operated, and pass/fail determination based on community-scale farming criteria.';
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
