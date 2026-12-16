<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-yukkuri — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-yukkuri-v1`
- **Display Name**: Yukkuri Commentary Video Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `yukkuriCommentaryVideoToRepositoryAnchor` -> `gov.RepositoryAnchor`, `yukkuriCommentaryVideoToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 5 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `YukkuriProject` (PK: `entityId`) — Top-level container representing one commentary video from topic intake through final render.
- `YukkuriScript` (PK: `entityId`) — The L/R dialogue script generated from a project topic, containing character lines and scene markers.
- `YukkuriVoiceTrack` (PK: `entityId`) — Synthesized TTS audio track for one or more characters in the script.
- `YukkuriVisualAsset` (PK: `entityId`) — A generated image, background, or effect asset used in the video composition.
- `YukkuriRenderedVideo` (PK: `entityId`) — The final headless-rendered mp4/webm output of the pipeline.
- `YukkuriReviewRecord` (PK: `entityId`) — An audit or review record attached to any pipeline artifact for governance and quality control.
