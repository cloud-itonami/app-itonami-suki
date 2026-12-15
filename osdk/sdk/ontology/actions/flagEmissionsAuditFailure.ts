import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagEmissionsAuditFailure {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditDate: {
      displayName: 'AuditDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    auditorSignature: {
      displayName: 'AuditorSignature';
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
    isAuditCompliant: {
      displayName: 'IsAuditCompliant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    noxEmissionGperHour: {
      displayName: 'NoxEmissionGperHour';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    pmEmissionGperHour: {
      displayName: 'PmEmissionGperHour';
      multiplicity: false;
      nullable: false;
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
   * Marks an emissions audit record as non-compliant when NOx or PM emission rates exceed community-scale farming thresholds, triggering a powertrain rework workflow.
   */
  export interface Params {
    readonly auditDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly auditorSignature?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAuditCompliant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly noxEmissionGperHour: ActionParam.PrimitiveType<'double'>;

    readonly pmEmissionGperHour: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks an emissions audit record as non-compliant when NOx or PM emission rates exceed community-scale farming thresholds, triggering a powertrain rework workflow.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagEmissionsAuditFailure.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagEmissionsAuditFailure.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks an emissions audit record as non-compliant when NOx or PM emission rates exceed community-scale farming thresholds, triggering a powertrain rework workflow.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} auditDate
 * @param {ActionParam.PrimitiveType<"string">} [auditorSignature]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAuditCompliant]
 * @param {ActionParam.PrimitiveType<"double">} noxEmissionGperHour
 * @param {ActionParam.PrimitiveType<"double">} pmEmissionGperHour
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagEmissionsAuditFailure extends ActionDefinition<flagEmissionsAuditFailure.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagEmissionsAuditFailure';
    description: 'Marks an emissions audit record as non-compliant when NOx or PM emission rates exceed community-scale farming thresholds, triggering a powertrain rework workflow.';
    displayName: 'Flag Emissions Audit Failure';
    modifiedEntities: {
      EmissionsAuditRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: flagEmissionsAuditFailure.ParamsDefinition;
    rid: 'ri.action.flag-emissions-audit-failure';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-emissions-audit-failure';

    signatures: flagEmissionsAuditFailure.Signatures;
  };
  apiName: 'flagEmissionsAuditFailure';
  type: 'action';
  unsanitizedApiName: 'flag-emissions-audit-failure';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagEmissionsAuditFailure: flagEmissionsAuditFailure = {
  apiName: 'flagEmissionsAuditFailure',
  type: 'action',
  unsanitizedApiName: 'flag-emissions-audit-failure',
  osdkMetadata: $osdkMetadata,
};
