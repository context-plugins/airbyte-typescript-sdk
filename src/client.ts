import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { AirbyteMarketingSite } from "./resources/airbyte-marketing-site.js";
import { WellKnown } from "./resources/well-known.js";
import { X402 } from "./resources/x402.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Discovery and documentation surface for airbyte.com. Programmatic data plane APIs are hosted at
 * https://api.airbyte.com.
 */
export class AirbyteClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  #airbyteMarketingSite?: AirbyteMarketingSite;
  #wellKnown?: WellKnown;
  #x402?: X402;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AIRBYTE_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AirbyteClient/1.0.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "1.0.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);
  }

  get airbyteMarketingSite(): AirbyteMarketingSite {
    return (this.#airbyteMarketingSite ??= new AirbyteMarketingSite(this.#rawClient, this.#servers));
  }

  get wellKnown(): WellKnown {
    return (this.#wellKnown ??= new WellKnown(this.#rawClient, this.#servers));
  }

  get x402(): X402 {
    return (this.#x402 ??= new X402(this.#rawClient, this.#servers));
  }
}
