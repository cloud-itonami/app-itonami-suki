import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace completeSilenSukiReview {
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
    emissionsAuditPassed: {
      displayName: 'EmissionsAuditPassed';
      multiplicity: false;
      nullable: true;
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
    hitchPtoCompatible: {
      displayName: 'HitchPtoCompatible';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    paintQualityScore: {
      displayName: 'PaintQualityScore';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    reviewDate: {
      displayName: 'ReviewDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    reviewerNotes: {
      displayName: 'ReviewerNotes';
      multiplicity: false;
      nullable: true;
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
   * Finalizes a quality review by recording paint quality score, hitch PTO compatibility, and emissions audit pass status. Requires all linked attestation records to be certified.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly emissionsAuditPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hitchPtoCompatible: ActionParam.PrimitiveType<'boolean'>;

    readonly paintQualityScore: ActionParam.PrimitiveType<'integer'>;

    readonly reviewDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly reviewerNotes?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalizes a quality review by recording paint quality score, hitch PTO compatibility, and emissions audit pass status. Requires all linked attestation records to be certified.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: completeSilenSukiReview.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<completeSilenSukiReview.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Finalizes a quality review by recording paint quality score, hitch PTO compatibility, and emissions audit pass status. Requires all linked attestation records to be certified.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"boolean">} [emissionsAuditPassed]
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} hitchPtoCompatible
 * @param {ActionParam.PrimitiveType<"integer">} paintQualityScore
 * @param {ActionParam.PrimitiveType<"timestamp">} reviewDate
 * @param {ActionParam.PrimitiveType<"string">} [reviewerNotes]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface completeSilenSukiReview extends ActionDefinition<completeSilenSukiReview.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completeSilenSukiReview';
    description: 'Finalizes a quality review by recording paint quality score, hitch PTO compatibility, and emissions audit pass status. Requires all linked attestation records to be certified.';
    displayName: 'Complete Silen Suki Review';
    modifiedEntities: {
      SilenSukiReview: {
        created: true;
        modified: false;
      };
    };
    parameters: completeSilenSukiReview.ParamsDefinition;
    rid: 'ri.action.complete-silen-suki-review';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'complete-silen-suki-review';

    signatures: completeSilenSukiReview.Signatures;
  };
  apiName: 'completeSilenSukiReview';
  type: 'action';
  unsanitizedApiName: 'complete-silen-suki-review';
  osdkMetadata: typeof $osdkMetadata;
}

export const completeSilenSukiReview: completeSilenSukiReview = {
  apiName: 'completeSilenSukiReview',
  type: 'action',
  unsanitizedApiName: 'complete-silen-suki-review',
  osdkMetadata: $osdkMetadata,
};
