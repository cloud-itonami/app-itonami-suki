import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace certifyCabAttestation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attestationTimestamp: {
      displayName: 'AttestationTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    cabSerial: {
      displayName: 'CabSerial';
      multiplicity: false;
      nullable: false;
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
    ergonomicPass: {
      displayName: 'ErgonomicPass';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    hasSurveillanceHardware: {
      displayName: 'HasSurveillanceHardware';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    visibilityAngleDeg: {
      displayName: 'VisibilityAngleDeg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Certifies a cab assembly attestation, verifying ergonomic fit and confirming zero surveillance hardware integration. Rejects if hasSurveillanceHardware is true.
   */
  export interface Params {
    readonly attestationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly cabSerial: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly ergonomicPass?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasSurveillanceHardware: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly visibilityAngleDeg: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Certifies a cab assembly attestation, verifying ergonomic fit and confirming zero surveillance hardware integration. Rejects if hasSurveillanceHardware is true.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: certifyCabAttestation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<certifyCabAttestation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Certifies a cab assembly attestation, verifying ergonomic fit and confirming zero surveillance hardware integration. Rejects if hasSurveillanceHardware is true.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [attestationTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} cabSerial
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"boolean">} [ergonomicPass]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} hasSurveillanceHardware
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} visibilityAngleDeg
 */
export interface certifyCabAttestation extends ActionDefinition<certifyCabAttestation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'certifyCabAttestation';
    description: 'Certifies a cab assembly attestation, verifying ergonomic fit and confirming zero surveillance hardware integration. Rejects if hasSurveillanceHardware is true.';
    displayName: 'Certify Cab Attestation';
    modifiedEntities: {
      CabAttestation: {
        created: true;
        modified: false;
      };
    };
    parameters: certifyCabAttestation.ParamsDefinition;
    rid: 'ri.action.certify-cab-attestation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'certify-cab-attestation';

    signatures: certifyCabAttestation.Signatures;
  };
  apiName: 'certifyCabAttestation';
  type: 'action';
  unsanitizedApiName: 'certify-cab-attestation';
  osdkMetadata: typeof $osdkMetadata;
}

export const certifyCabAttestation: certifyCabAttestation = {
  apiName: 'certifyCabAttestation',
  type: 'action',
  unsanitizedApiName: 'certify-cab-attestation',
  osdkMetadata: $osdkMetadata,
};
