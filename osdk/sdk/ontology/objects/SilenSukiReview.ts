import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CabAttestation } from './CabAttestation.js';
import type { ChassisAttestation } from './ChassisAttestation.js';
import type { PowertrainAttestation } from './PowertrainAttestation.js';
import type { EmissionsAuditRecord } from './EmissionsAuditRecord.js';
import type { FieldTestRecord } from './FieldTestRecord.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace SilenSukiReview {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'reviewApproved'
    | 'reviewDate'
    | 'reviewerName'
    | 'tractorSerialNumber'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly silenSukiReview: $SingleLinkAccessor<CabAttestation>;
    readonly silenSukiReviewRef2: $SingleLinkAccessor<ChassisAttestation>;
    readonly silenSukiReviewRef3: $SingleLinkAccessor<PowertrainAttestation>;
    readonly silenSukiReviewRef4: $SingleLinkAccessor<EmissionsAuditRecord>;
    readonly silenSukiReviewRef5: $SingleLinkAccessor<FieldTestRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReviewApproved'
     */
    readonly reviewApproved: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReviewDate'
     */
    readonly reviewDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReviewerName'
     */
    readonly reviewerName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TractorSerialNumber'
     */
    readonly tractorSerialNumber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<SilenSukiReview, SilenSukiReview.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SilenSukiReview.Props = keyof SilenSukiReview.Props,
  > = $Osdk.Instance<SilenSukiReview, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SilenSukiReview.Props = keyof SilenSukiReview.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SilenSukiReview extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SilenSukiReview';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SilenSukiReview.ObjectSet;
    props: SilenSukiReview.Props;
    linksType: SilenSukiReview.Links;
    strictProps: SilenSukiReview.StrictProps;
    requiredProps: 'entityId';
    apiName: 'SilenSukiReview';
    description: 'Final artisan review record certifying a completed farm tractor for release to the mitsuho operator-side actor.';
    displayName: 'Silen-Suki Review';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      silenSukiReview: $ObjectMetadata.Link<CabAttestation, false>;
      silenSukiReviewRef2: $ObjectMetadata.Link<ChassisAttestation, false>;
      silenSukiReviewRef3: $ObjectMetadata.Link<PowertrainAttestation, false>;
      silenSukiReviewRef4: $ObjectMetadata.Link<EmissionsAuditRecord, false>;
      silenSukiReviewRef5: $ObjectMetadata.Link<FieldTestRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReviewApproved'
       */
      reviewApproved: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReviewDate'
       */
      reviewDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReviewerName'
       */
      reviewerName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TractorSerialNumber'
       */
      tractorSerialNumber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.SilenSukiReview';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const SilenSukiReview = {
  type: 'object',
  apiName: 'SilenSukiReview',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SilenSukiReview',
  },
} satisfies SilenSukiReview & { internalDoNotUseMetadata: { rid: string } } as SilenSukiReview;
