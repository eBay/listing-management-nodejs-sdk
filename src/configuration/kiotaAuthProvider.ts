import { ListingManagementConfiguration } from "./listingManagementConfiguration.js";
import { TokenContext } from "./tokenContext.js";

const ALLOWED_HOSTS = ["api.ebay.com", "apim.ebay.com", "apiz.ebay.com", "api.sandbox.ebay.com", "apim.sandbox.ebay.com", "apiz.sandbox.ebay.com", "graphqlapi.sandbox.ebay.com"];

// Bridges TokenContext + config.accessToken into a bearer-token provider for HTTP requests.
// Per-call token from TokenContext wins; static config.accessToken is fallback.
// Mirrors com.ebay.listingmanagement.configuration.KiotaAuthProvider
export class KiotaAuthProvider {
  constructor(private readonly config: ListingManagementConfiguration) {}

  getAuthorizationToken(): string {
    const token = TokenContext.get() ?? this.config.accessToken;
    if (!token) {
      throw new Error(
        "No access token. Pass accessToken per-call or set ListingManagementConfiguration.accessToken."
      );
    }
    return token;
  }

  getAllowedHosts(): Set<string> {
    return new Set<string>([...ALLOWED_HOSTS, ...(this.config.allowedHosts ?? [])]);
  }
}
