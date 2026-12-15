import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace synthesizeYukkuriVoice {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    characterName: {
      displayName: 'CharacterName';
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
    durationSeconds: {
      displayName: 'DurationSeconds';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    synthesizedAt: {
      displayName: 'SynthesizedAt';
      multiplicity: false;
      nullable: true;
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
    voiceModel: {
      displayName: 'VoiceModel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Run TTS synthesis for a character voice track based on the script.
   */
  export interface Params {
    readonly characterName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly durationSeconds: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly synthesizedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly voiceModel: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run TTS synthesis for a character voice track based on the script.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: synthesizeYukkuriVoice.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<synthesizeYukkuriVoice.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run TTS synthesis for a character voice track based on the script.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} characterName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} durationSeconds
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [synthesizedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} voiceModel
 */
export interface synthesizeYukkuriVoice extends ActionDefinition<synthesizeYukkuriVoice.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'synthesizeYukkuriVoice';
    description: 'Run TTS synthesis for a character voice track based on the script.';
    displayName: 'Synthesize Yukkuri Voice';
    modifiedEntities: {
      YukkuriVoiceTrack: {
        created: true;
        modified: false;
      };
    };
    parameters: synthesizeYukkuriVoice.ParamsDefinition;
    rid: 'ri.action.synthesize-yukkuri-voice';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'synthesize-yukkuri-voice';

    signatures: synthesizeYukkuriVoice.Signatures;
  };
  apiName: 'synthesizeYukkuriVoice';
  type: 'action';
  unsanitizedApiName: 'synthesize-yukkuri-voice';
  osdkMetadata: typeof $osdkMetadata;
}

export const synthesizeYukkuriVoice: synthesizeYukkuriVoice = {
  apiName: 'synthesizeYukkuriVoice',
  type: 'action',
  unsanitizedApiName: 'synthesize-yukkuri-voice',
  osdkMetadata: $osdkMetadata,
};
