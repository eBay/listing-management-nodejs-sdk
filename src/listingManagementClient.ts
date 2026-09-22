import { ListingManagementConfiguration } from "./configuration/listingManagementConfiguration.js";
import { RequestOptions } from "./configuration/requestOptions.js";
import { FeedClient, InventoryClient, MediaClient, StoresClient } from "./clients/rest/index.js";
import { KiotaAuthProvider } from "./configuration/kiotaAuthProvider.js";
import { DynamicGraphQLClient } from "./clients/graphql/dynamicGraphQLClient.js";
import { ListingGraphQLClient } from "./clients/graphql/listingGraphQLClient.js";

/** Default configuration values matching Java SDK behavior */
const DEFAULT_CONFIG: Required<ListingManagementConfiguration> = {
  accessToken: "",
  allowedHosts: [],
  defaultRequestOptions: new RequestOptions(),
  feedBaseUrl: "https://api.ebay.com/sell/feed/v1",
  inventoryBaseUrl: "https://api.ebay.com/sell/inventory/v1",
  mediaBaseUrl: "https://apim.ebay.com/commerce/media/v1_beta",
  storesBaseUrl: "https://api.ebay.com/sell/stores/v1",
  graphQLBaseUrl: "https://api.ebay.com/graphql",
};

const ALLOWED_HOSTS = ["api.ebay.com", "apim.ebay.com", "apiz.ebay.com", "api.sandbox.ebay.com", "apim.sandbox.ebay.com", "apiz.sandbox.ebay.com", "graphqlapi.sandbox.ebay.com"];

/** Validate that a URL uses an allowed host. */
function validateUrl(url: string, allowedHosts: string[]): void {
  try {
    const urlObj = new URL(url);
    const host = urlObj.hostname;
    if (!allowedHosts.includes(host)) {
      throw new Error(
        `Invalid host: ${host}. Must be one of: ${allowedHosts.join(", ")}`
      );
    }
  } catch (e) {
    if (e instanceof Error && e.message.includes("Invalid host")) {
      throw e;
    }
    throw new Error(`Invalid URL format: ${url}`);
  }
}

/**
 * Main facade for the Listing Management SDK.
 * Provides unified access to Feed, Inventory, Media, Stores REST APIs and GraphQL.
 *
 * Mirrors com.ebay.listingmanagement.ListingManagementClient
 *
 * @example
 * const sdk = new ListingManagementClient({
 *   accessToken: "your-token"
 * });
 * const items = await sdk.inventory.getInventoryItems({ query: { limit: "10", offset: "0" } });
 * await sdk.close();
 */
export class ListingManagementClient {
  readonly feed: FeedClient;
  readonly inventory: InventoryClient;
  readonly media: MediaClient;
  readonly stores: StoresClient;
  readonly graphql: ListingGraphQLClient;

  constructor(config?: ListingManagementConfiguration) {
    // Merge provided config with defaults
    const mergedConfig: Required<ListingManagementConfiguration> = {
      ...DEFAULT_CONFIG,
      ...config,
    };

    // Validate all URLs
    const allowedHosts = [...ALLOWED_HOSTS, ...(mergedConfig.allowedHosts ?? [])];
    if (mergedConfig.feedBaseUrl) validateUrl(mergedConfig.feedBaseUrl, allowedHosts);
    if (mergedConfig.inventoryBaseUrl) validateUrl(mergedConfig.inventoryBaseUrl, allowedHosts);
    if (mergedConfig.mediaBaseUrl) validateUrl(mergedConfig.mediaBaseUrl, allowedHosts);
    if (mergedConfig.storesBaseUrl) validateUrl(mergedConfig.storesBaseUrl, allowedHosts);
    if (mergedConfig.graphQLBaseUrl) validateUrl(mergedConfig.graphQLBaseUrl, allowedHosts);

    const auth = new KiotaAuthProvider(mergedConfig);
    this.feed = new FeedClient(mergedConfig, auth);
    this.inventory = new InventoryClient(mergedConfig, auth);
    this.media = new MediaClient(mergedConfig, auth);
    this.stores = new StoresClient(mergedConfig, auth);
    const dynamic = new DynamicGraphQLClient(mergedConfig);
    this.graphql = new ListingGraphQLClient(dynamic, mergedConfig);
  }

  /**
   * Release held resources and clean up connections.
   *
   * In Node.js, fetch-based HTTP clients are stateless and don't maintain persistent
   * connections, so this method is a no-op. It is provided for API parity with the Java
   * SDK (which manages OkHttpClient connection pools) and Python SDK (which manages AsyncClient).
   *
   * It is safe to call but not required. Applications can safely skip calling this method,
   * though it is recommended to call it for consistency with other language SDKs and to
   * ensure compatibility if the underlying HTTP implementation changes in the future.
   *
   * @returns A fulfilled promise.
   *
   * @example
   * const sdk = new ListingManagementClient(config);
   * const items = await sdk.inventory.getInventoryItems(...);
   * await sdk.close(); // Optional but recommended for consistency.
   */
}
