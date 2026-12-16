import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace certifyPowertrainAttestation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attestationDate: {
      displayName: 'AttestationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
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
    engineDisplacementCc: {
      displayName: 'EngineDisplacementCc';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    torqueOutputNm: {
      displayName: 'TorqueOutputNm';
      multiplicity: false;
      nullable: true;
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
   * Certifies a powertrain attestation record, validating engine, transmission, and drivetrain assembly compliance.
   */
  export interface Params {
    readonly attestationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly engineDisplacementCc: ActionParam.PrimitiveType<'integer'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly torqueOutputNm?: ActionParam.PrimitiveType<'double'> | null;

    readonly tractorSerialNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Certifies a powertrain attestation record, validating engine, transmission, and drivetrain assembly compliance.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: certifyPowertrainAttestation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<certifyPowertrainAttestation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Certifies a powertrain attestation record, validating engine, transmission, and drivetrain assembly compliance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} attestationDate
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"integer">} engineDisplacementCc
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} [torqueOutputNm]
 * @param {ActionParam.PrimitiveType<"string">} tractorSerialNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface certifyPowertrainAttestation extends ActionDefinition<certifyPowertrainAttestation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'certifyPowertrainAttestation';
    description: 'Certifies a powertrain attestation record, validating engine, transmission, and drivetrain assembly compliance.';
    displayName: 'Certify Powertrain Attestation';
    modifiedEntities: {
      PowertrainAttestation: {
        created: true;
        modified: false;
      };
    };
    parameters: certifyPowertrainAttestation.ParamsDefinition;
    rid: 'ri.action.certify-powertrain-attestation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'certify-powertrain-attestation';

    signatures: certifyPowertrainAttestation.Signatures;
  };
  apiName: 'certifyPowertrainAttestation';
  type: 'action';
  unsanitizedApiName: 'certify-powertrain-attestation';
  osdkMetadata: typeof $osdkMetadata;
}

export const certifyPowertrainAttestation: certifyPowertrainAttestation = {
  apiName: 'certifyPowertrainAttestation',
  type: 'action',
  unsanitizedApiName: 'certify-powertrain-attestation',
  osdkMetadata: $osdkMetadata,
};
