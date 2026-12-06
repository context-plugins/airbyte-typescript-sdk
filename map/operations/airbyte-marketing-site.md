<!-- Generated file — do not edit; regenerated with the SDK. -->

# AirbyteMarketingSite — operations

Accessor: `client.airbyteMarketingSite` · Source: `src/resources/airbyte-marketing-site.ts` · 1 operation · Request types: namespace `AirbyteMarketingSite`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `airbyte`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getHomepage

- **Signature**: `getHomepage(options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `GET /`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AirbyteError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

