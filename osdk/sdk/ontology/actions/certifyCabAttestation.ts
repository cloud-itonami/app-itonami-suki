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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ergonomicScore: {
      displayName: 'ErgonomicScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    safetyCertified: {
      displayName: 'SafetyCertified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Certifies a cab assembly attestation record, validating ergonomic and safety compliance for a farm tractor unit.
   */
  export interface Params {
    readonly attestationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly ergonomicScore: ActionParam.PrimitiveType<'double'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly safetyCertified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly tractorSerialNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Certifies a cab assembly attestation record, validating ergonomic and safety compliance for a farm tractor unit.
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
 * Certifies a cab assembly attestation record, validating ergonomic and safety compliance for a farm tractor unit.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} attestationDate
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} ergonomicScore
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"boolean">} [safetyCertified]
 * @param {ActionParam.PrimitiveType<"string">} tractorSerialNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface certifyCabAttestation extends ActionDefinition<certifyCabAttestation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'certifyCabAttestation';
    description: 'Certifies a cab assembly attestation record, validating ergonomic and safety compliance for a farm tractor unit.';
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
