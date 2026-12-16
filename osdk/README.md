<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-suki — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-suki-v1`
- **Display Name**: Suki Farm Tractor Manufacturing Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `sukiFarmTractorManufacturingToRepositoryAnchor` -> `gov.RepositoryAnchor`, `sukiFarmTractorManufacturingToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `CabAttestation` (PK: `entityId`) — Attestation record certifying cab assembly compliance for a farm tractor unit, including ergonomic and safety verification.
- `ChassisAttestation` (PK: `entityId`) — Attestation record certifying chassis frame integrity, weld quality, and structural load compliance for a farm tractor unit.
- `PowertrainAttestation` (PK: `entityId`) — Attestation record certifying engine, transmission, and drivetrain assembly compliance for a farm tractor unit.
- `EmissionsAuditRecord` (PK: `entityId`) — Audit record tracking emissions compliance testing and regulatory certification status for a farm tractor unit.
- `FieldTestRecord` (PK: `entityId`) — Record of on-field operational testing including tilling, plowing, and PTO performance verification for a farm tractor unit.
- `SilenSukiReview` (PK: `entityId`) — Final artisan review record certifying a completed farm tractor for release to the mitsuho operator-side actor.
