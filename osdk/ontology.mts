import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objYukkuriProject = defineObject({
  apiName: "YukkuriProject",
  displayName: "Yukkuri Project",
  pluralDisplayName: "Yukkuri Projects",
  description: "Top-level container representing one commentary video from topic intake through final render.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    topic: str(),
    status: str(),
    statusLabel: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objYukkuriScript = defineObject({
  apiName: "YukkuriScript",
  displayName: "Yukkuri Script",
  pluralDisplayName: "Yukkuri Scripts",
  description: "The L/R dialogue script generated from a project topic, containing character lines and scene markers.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sceneCount: int(),
    dialogueLines: int(),
    generatedAt: ts(),
    reviewApproved: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objYukkuriVoiceTrack = defineObject({
  apiName: "YukkuriVoiceTrack",
  displayName: "Yukkuri Voice Track",
  pluralDisplayName: "Yukkuri Voice Tracks",
  description: "Synthesized TTS audio track for one or more characters in the script.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    characterName: str(),
    durationSeconds: dbl(),
    sampleRateHz: int(),
    synthesizedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objYukkuriVisualAsset = defineObject({
  apiName: "YukkuriVisualAsset",
  displayName: "Yukkuri Visual Asset",
  pluralDisplayName: "Yukkuri Visual Assets",
  description: "A generated image, background, or effect asset used in the video composition.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assetType: str(),
    ipfsCid: str(),
    resolutionWidth: int(),
    resolutionHeight: int(),
    generatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objYukkuriRenderedVideo = defineObject({
  apiName: "YukkuriRenderedVideo",
  displayName: "Yukkuri Rendered Video",
  pluralDisplayName: "Yukkuri Rendered Videos",
  description: "The final headless-rendered mp4/webm output of the pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    outputFormat: str(),
    durationSeconds: dbl(),
    fileSizeBytes: int(),
    renderedAt: ts(),
    published: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objYukkuriReviewRecord = defineObject({
  apiName: "YukkuriReviewRecord",
  displayName: "Yukkuri Review Record",
  pluralDisplayName: "Yukkuri Review Records",
  description: "An audit or review record attached to any pipeline artifact for governance and quality control.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reviewerDid: str(),
    approved: bool(),
    reviewedAt: ts(),
    notes: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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
      apiName: "parentProject",
      displayName: "parentProject",
      pluralDisplayName: "parentProject",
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
      apiName: "parentScript",
      displayName: "parentScript",
      pluralDisplayName: "parentScript",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkScriptHasVisualAsset = defineLink({
  apiName: "scriptHasVisualAsset",
  one: {
    object: objYukkuriScript,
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
      apiName: "parentScript",
      displayName: "parentScript",
      pluralDisplayName: "parentScript",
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
      apiName: "parentProject",
      displayName: "parentProject",
      pluralDisplayName: "parentProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkArtifactHasReviewRecord = defineLink({
  apiName: "artifactHasReviewRecord",
  one: {
    object: objYukkuriProject,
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
      apiName: "parentProject",
      displayName: "parentProject",
      pluralDisplayName: "parentProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "yukkuriCommentaryVideoToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "yukkuriCommentaryVideoGovernedRecords",
      displayName: "yukkuriCommentaryVideoGovernedRecords",
      pluralDisplayName: "yukkuriCommentaryVideoGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objYukkuriProject,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "yukkuriCommentaryVideoToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "yukkuriCommentaryVideoDomainItems",
      displayName: "yukkuriCommentaryVideoDomainItems",
      pluralDisplayName: "yukkuriCommentaryVideoDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objYukkuriProject,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCreateYukkuriProject = defineCreateObjectAction({
  objectType: objYukkuriProject,
  apiName: "create-yukkuri-project",
  displayName: "Create Yukkuri Project",
  description: "Initialize a new commentary video project from a given topic string.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    topic: reqStr(),
    status: reqStr(),
    statusLabel: reqStr(),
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
  description: "Invoke the LLM pipeline to produce an L/R dialogue script for the project.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sceneCount: reqInt(),
    dialogueLines: reqInt(),
    generatedAt: reqTs(),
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
  description: "Run TTS synthesis for a character's dialogue lines in the script.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    characterName: reqStr(),
    durationSeconds: reqDbl(),
    sampleRateHz: reqInt(),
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
  description: "Execute headless rendering combining script, voice, and visual assets into final video.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    outputFormat: reqStr(),
    durationSeconds: reqDbl(),
    fileSizeBytes: reqInt(),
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
  description: "Create a governance review record for a rendered video artifact.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reviewerDid: reqStr(),
    approved: reqBool(),
    reviewedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishYukkuriVideo = defineCreateObjectAction({
  objectType: objYukkuriRenderedVideo,
  apiName: "publish-yukkuri-video",
  displayName: "Publish Yukkuri Video",
  description: "Upload the rendered video to YouTube and mark it as published.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    outputFormat: reqStr(),
    durationSeconds: reqDbl(),
    fileSizeBytes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
