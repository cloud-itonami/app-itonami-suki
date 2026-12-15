import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace certifyChassisAttestation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attestationTimestamp: {
      displayName: 'AttestationTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    chassisSerial: {
      displayName: 'ChassisSerial';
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    frameGaugeMm: {
      displayName: 'FrameGaugeMm';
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
    isStructurallyCertified: {
      displayName: 'IsStructurallyCertified';
      multiplicity: false;
      nullable: true;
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
    weldPassRate: {
      displayName: 'WeldPassRate';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Marks a chassis attestation as structurally certified after all weld NDT inspections pass. Sets isStructurallyCertified to true and records the attestation timestamp.
   */
  export interface Params {
    readonly attestationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly chassisSerial: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly frameGaugeMm: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isStructurallyCertified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly weldPassRate: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a chassis attestation as structurally certified after all weld NDT inspections pass. Sets isStructurallyCertified to true and records the attestation timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: certifyChassisAttestation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<certifyChassisAttestation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a chassis attestation as structurally certified after all weld NDT inspections pass. Sets isStructurallyCertified to true and records the attestation timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [attestationTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} chassisSerial
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} frameGaugeMm
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isStructurallyCertified]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} weldPassRate
 */
export interface certifyChassisAttestation extends ActionDefinition<certifyChassisAttestation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'certifyChassisAttestation';
    description: 'Marks a chassis attestation as structurally certified after all weld NDT inspections pass. Sets isStructurallyCertified to true and records the attestation timestamp.';
    displayName: 'Certify Chassis Attestation';
    modifiedEntities: {
      ChassisAttestation: {
        created: true;
        modified: false;
      };
    };
    parameters: certifyChassisAttestation.ParamsDefinition;
    rid: 'ri.action.certify-chassis-attestation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'certify-chassis-attestation';

    signatures: certifyChassisAttestation.Signatures;
  };
  apiName: 'certifyChassisAttestation';
  type: 'action';
  unsanitizedApiName: 'certify-chassis-attestation';
  osdkMetadata: typeof $osdkMetadata;
}

export const certifyChassisAttestation: certifyChassisAttestation = {
  apiName: 'certifyChassisAttestation',
  type: 'action',
  unsanitizedApiName: 'certify-chassis-attestation',
  osdkMetadata: $osdkMetadata,
};
