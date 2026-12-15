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
    attestationTimestamp: {
      displayName: 'AttestationTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    engineSerial: {
      displayName: 'EngineSerial';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    fuelSystemType: {
      displayName: 'FuelSystemType';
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
    hasMechanicalGovernor: {
      displayName: 'HasMechanicalGovernor';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ratedHorsepower: {
      displayName: 'RatedHorsepower';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Signs off a powertrain attestation, verifying mechanical governor presence and rated horsepower within Wave 1 bounds (50-200 hp). Rejects if hasMechanicalGovernor is false.
   */
  export interface Params {
    readonly attestationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly engineSerial: ActionParam.PrimitiveType<'string'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fuelSystemType: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasMechanicalGovernor?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ratedHorsepower: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Signs off a powertrain attestation, verifying mechanical governor presence and rated horsepower within Wave 1 bounds (50-200 hp). Rejects if hasMechanicalGovernor is false.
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
 * Signs off a powertrain attestation, verifying mechanical governor presence and rated horsepower within Wave 1 bounds (50-200 hp). Rejects if hasMechanicalGovernor is false.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [attestationTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} engineSerial
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fuelSystemType
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hasMechanicalGovernor]
 * @param {ActionParam.PrimitiveType<"integer">} ratedHorsepower
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface certifyPowertrainAttestation extends ActionDefinition<certifyPowertrainAttestation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'certifyPowertrainAttestation';
    description: 'Signs off a powertrain attestation, verifying mechanical governor presence and rated horsepower within Wave 1 bounds (50-200 hp). Rejects if hasMechanicalGovernor is false.';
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
