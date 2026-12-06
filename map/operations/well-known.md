<!-- Generated file — do not edit; regenerated with the SDK. -->

# WellKnown — operations

Accessor: `client.wellKnown` · Source: `src/resources/well-known.ts` · 1 operation · Request types: namespace `WellKnown`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `airbyte`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getApiCatalog

- **Signature**: `getApiCatalog(options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `GET /.well-known/api-catalog`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AirbyteError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

