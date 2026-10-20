// Copyright 2026 eBay Inc.
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

import { DEFAULT_ALLOWED_HOSTS } from "./configuration/allowedHosts.js";
import { FeedClient, InventoryClient, MediaClient, StoresClient } from "./clients/rest/index.js";
import { KiotaAuthProvider } from "./configuration/kiotaAuthProvider.js";
import { RequestOptions } from "./configuration/requestOptions.js";
import type { ListingManagementConfiguration } from "./configuration/listingManagementConfiguration.js";
import { DynamicGraphQLClient } from "./clients/graphql/dynamicGraphQLClient.js";
import { ListingGraphQLClient } from "./clients/graphql/listingGraphQLClient.js";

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

function validateUrl(url: string, allowedHosts: readonly string[]): void {
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch (error) {
    throw new Error(`Invalid URL format: ${url}`, { cause: error });
  }
  if (parsed.protocol !== "https:") {
    throw new Error(`URL must use https: ${url}`);
  }
  const host = parsed.hostname;
  if (!allowedHosts.includes(host)) {
    throw new Error(`Invalid host: ${host}. Must be one of: ${allowedHosts.join(", ")}`);
  }
}

/** Main facade for the Listing Management SDK. */
export class ListingManagementClient {
  readonly feed: FeedClient;
  readonly inventory: InventoryClient;
  readonly media: MediaClient;
  readonly stores: StoresClient;
  readonly graphql: ListingGraphQLClient;

  constructor(config?: ListingManagementConfiguration) {
    const { accessToken: providedToken, ...configWithoutToken } = config ?? {};
    const merged: Required<ListingManagementConfiguration> = {
      ...DEFAULT_CONFIG,
      ...configWithoutToken,
    };
    Object.defineProperty(merged, "accessToken", {
      value: providedToken ?? "",
      enumerable: false,
      writable: true,
      configurable: true,
    });
    Object.defineProperty(merged, "toJSON", {
      enumerable: false,
      value: () => {
        const safe: Record<string, unknown> = {};
        for (const key of Object.keys(merged)) {
          if (key !== "accessToken") {
            safe[key] = merged[key as keyof typeof merged];
          }
        }
        return safe;
      },
    });
    const allowedHosts = [...DEFAULT_ALLOWED_HOSTS, ...merged.allowedHosts];
    validateUrl(merged.feedBaseUrl, allowedHosts);
    validateUrl(merged.inventoryBaseUrl, allowedHosts);
    validateUrl(merged.mediaBaseUrl, allowedHosts);
    validateUrl(merged.storesBaseUrl, allowedHosts);
    validateUrl(merged.graphQLBaseUrl, allowedHosts);
    const auth = new KiotaAuthProvider(merged);
    this.feed = new FeedClient(merged, auth);
    this.inventory = new InventoryClient(merged, auth);
    this.media = new MediaClient(merged, auth);
    this.stores = new StoresClient(merged, auth);
    this.graphql = new ListingGraphQLClient(new DynamicGraphQLClient(merged), merged);
  }
}
