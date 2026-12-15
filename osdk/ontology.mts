import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-yukkuri under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objYukkuriProject = defineObject({
  apiName: "YukkuriProject",
  displayName: "Yukkuri Project",
  pluralDisplayName: "Yukkuri Projects",
  description: "A single commentary-video project representing one topic-to-video lifecycle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    topic: str(),
    status: str(),
    isPublished: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objYukkuriScript = defineObject({
  apiName: "YukkuriScript",
  displayName: "Yukkuri Script",
  pluralDisplayName: "Yukkuri Scripts",
  description: "The L/R dialogue script generated for a Yukkuri commentary video.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    projectId: str(),
    dialogueLines: int(),
    language: str(),
    generatedAt: ts(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objYukkuriVoiceTrack = defineObject({
  apiName: "YukkuriVoiceTrack",
  displayName: "Yukkuri Voice Track",
  pluralDisplayName: "Yukkuri Voice Tracks",
  description: "A synthesized TTS voice track for one character in the script.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    characterName: str(),
    voiceModel: str(),
    durationSeconds: dbl(),
    synthesizedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objYukkuriVisualAsset = defineObject({
  apiName: "YukkuriVisualAsset",
  displayName: "Yukkuri Visual Asset",
  pluralDisplayName: "Yukkuri Visual Assets",
  description: "A generated image, SFX, or background asset used in the video.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assetType: str(),
    ipfsCid: str(),
    fileSizeBytes: int(),
    generatedAt: ts(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objYukkuriRenderedVideo = defineObject({
  apiName: "YukkuriRenderedVideo",
  displayName: "Yukkuri Rendered Video",
  pluralDisplayName: "Yukkuri Rendered Videos",
  description: "The final rendered mp4/webm output of a commentary video project.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    projectId: str(),
    format: str(),
    resolutionWidth: int(),
    resolutionHeight: int(),
    renderedAt: ts(),
    youtubeUrl: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objYukkuriReviewRecord = defineObject({
  apiName: "YukkuriReviewRecord",
  displayName: "Yukkuri Review Record",
  pluralDisplayName: "Yukkuri Review Records",
  description: "A review or critique record for a rendered video or script.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reviewerDid: str(),
    score: dbl(),
    feedback: str(),
    reviewedAt: ts(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProjectHasScript = defineLink({
  apiName: "projectHasScript",
  one: {
    object: objYukkuriProject,
    metadata: {
      apiName: "scripts",
      displayName: "scripts",
      pluralDisplayName: "scripts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objYukkuriScript,
    metadata: {
      apiName: "project",
      displayName: "project",
      pluralDisplayName: "project",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkScriptHasVoiceTrack = defineLink({
  apiName: "scriptHasVoiceTrack",
  one: {
    object: objYukkuriScript,
    metadata: {
      apiName: "voiceTracks",
      displayName: "voiceTracks",
      pluralDisplayName: "voiceTracks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objYukkuriVoiceTrack,
    metadata: {
      apiName: "script",
      displayName: "script",
      pluralDisplayName: "script",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectHasVisualAsset = defineLink({
  apiName: "projectHasVisualAsset",
  one: {
    object: objYukkuriProject,
    metadata: {
      apiName: "visualAssets",
      displayName: "visualAssets",
      pluralDisplayName: "visualAssets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objYukkuriVisualAsset,
    metadata: {
      apiName: "project",
      displayName: "project",
      pluralDisplayName: "project",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectHasRenderedVideo = defineLink({
  apiName: "projectHasRenderedVideo",
  one: {
    object: objYukkuriProject,
    metadata: {
      apiName: "renderedVideos",
      displayName: "renderedVideos",
      pluralDisplayName: "renderedVideos",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objYukkuriRenderedVideo,
    metadata: {
      apiName: "project",
      displayName: "project",
      pluralDisplayName: "project",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRenderedVideoHasReview = defineLink({
  apiName: "renderedVideoHasReview",
  one: {
    object: objYukkuriRenderedVideo,
    metadata: {
      apiName: "reviewRecords",
      displayName: "reviewRecords",
      pluralDisplayName: "reviewRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objYukkuriReviewRecord,
    metadata: {
      apiName: "renderedVideo",
      displayName: "renderedVideo",
      pluralDisplayName: "renderedVideo",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCreateYukkuriProject = defineCreateObjectAction({
  objectType: objYukkuriProject,
  apiName: "create-yukkuri-project",
  displayName: "Create Yukkuri Project",
  description: "Initialize a new commentary video project from a given topic.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    topic: reqStr(),
    status: reqStr(),
    isPublished: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateYukkuriScript = defineCreateObjectAction({
  objectType: objYukkuriScript,
  apiName: "generate-yukkuri-script",
  displayName: "Generate Yukkuri Script",
  description: "Invoke the LLM to produce an L/R dialogue script for the project.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    projectId: reqStr(),
    dialogueLines: reqInt(),
    language: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSynthesizeYukkuriVoice = defineCreateObjectAction({
  objectType: objYukkuriVoiceTrack,
  apiName: "synthesize-yukkuri-voice",
  displayName: "Synthesize Yukkuri Voice",
  description: "Run TTS synthesis for a character voice track based on the script.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    characterName: reqStr(),
    voiceModel: reqStr(),
    durationSeconds: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenderYukkuriVideo = defineCreateObjectAction({
  objectType: objYukkuriRenderedVideo,
  apiName: "render-yukkuri-video",
  displayName: "Render Yukkuri Video",
  description: "Trigger headless rendering to produce the final mp4/webm output.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    projectId: reqStr(),
    format: reqStr(),
    resolutionWidth: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReviewYukkuriVideo = defineCreateObjectAction({
  objectType: objYukkuriReviewRecord,
  apiName: "review-yukkuri-video",
  displayName: "Review Yukkuri Video",
  description: "Record a review critique for a rendered video with score and feedback.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reviewerDid: reqStr(),
    score: reqDbl(),
    feedback: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishYukkuriVideo = defineCreateObjectAction({
  objectType: objYukkuriProject,
  apiName: "publish-yukkuri-video",
  displayName: "Publish Yukkuri Video",
  description: "Mark the project as published and upload the rendered video to YouTube.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    topic: reqStr(),
    status: reqStr(),
    isPublished: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
