import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { YukkuriProject } from './YukkuriProject.js';
import type { YukkuriReviewRecord } from './YukkuriReviewRecord.js';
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

export namespace YukkuriRenderedVideo {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'format'
    | 'governanceStatus'
    | 'projectId'
    | 'renderedAt'
    | 'resolutionHeight'
    | 'resolutionWidth'
    | 'updatedAt'
    | 'validationDigest'
    | 'youtubeUrl';

  export interface Links {
    readonly project: $SingleLinkAccessor<YukkuriProject>;
    readonly reviewRecords: YukkuriReviewRecord.ObjectSet;
  }

  export interface Props {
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
     *   display name: 'Format'
     */
    readonly format: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProjectId'
     */
    readonly projectId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RenderedAt'
     */
    readonly renderedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ResolutionHeight'
     */
    readonly resolutionHeight: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ResolutionWidth'
     */
    readonly resolutionWidth: $PropType['integer'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'YoutubeUrl'
     */
    readonly youtubeUrl: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<YukkuriRenderedVideo, YukkuriRenderedVideo.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof YukkuriRenderedVideo.Props = keyof YukkuriRenderedVideo.Props,
  > = $Osdk.Instance<YukkuriRenderedVideo, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof YukkuriRenderedVideo.Props = keyof YukkuriRenderedVideo.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface YukkuriRenderedVideo extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'YukkuriRenderedVideo';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: YukkuriRenderedVideo.ObjectSet;
    props: YukkuriRenderedVideo.Props;
    linksType: YukkuriRenderedVideo.Links;
    strictProps: YukkuriRenderedVideo.StrictProps;
    requiredProps: 'entityId';
    apiName: 'YukkuriRenderedVideo';
    description: 'The final rendered mp4/webm output of a commentary video project.';
    displayName: 'Yukkuri Rendered Video';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      project: $ObjectMetadata.Link<YukkuriProject, false>;
      reviewRecords: $ObjectMetadata.Link<YukkuriReviewRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'Format'
       */
      format: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProjectId'
       */
      projectId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RenderedAt'
       */
      renderedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ResolutionHeight'
       */
      resolutionHeight: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ResolutionWidth'
       */
      resolutionWidth: $PropertyDef<'integer', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'YoutubeUrl'
       */
      youtubeUrl: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.YukkuriRenderedVideo';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const YukkuriRenderedVideo = {
  type: 'object',
  apiName: 'YukkuriRenderedVideo',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.YukkuriRenderedVideo',
  },
} satisfies YukkuriRenderedVideo & { internalDoNotUseMetadata: { rid: string } } as YukkuriRenderedVideo;
