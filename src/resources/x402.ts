import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import type { Servers } from "../servers.js";

export class X402 {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * x402 payment discovery probe
   *
   * @remarks
   * Returns HTTP 402 with PAYMENT-REQUIRED for agent scanners. No charge on the marketing origin.
   *
   * @throws {@link X402.X402DiscoveryProbeError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AirbyteError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  x402DiscoveryProbe(options?: RequestOptions): ApiPromise<undefined, X402.X402DiscoveryProbeError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/x402"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: X402.X402DiscoveryProbeError,
      },
      options,
    );
  }
}

export namespace X402 {
  export class X402DiscoveryProbeError extends ApiError {
    declare readonly payload: Declared<"error402", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<X402DiscoveryProbeError> = [
      { on: 402, kind: "error402", decode: { kind: "empty" } },
    ];
  }
}
