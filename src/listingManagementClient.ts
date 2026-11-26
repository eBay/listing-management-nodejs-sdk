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

import { assertTrustedUrl } from "./configuration/allowedHosts.js";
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
    assertTrustedUrl(merged.feedBaseUrl, merged.allowedHosts);
    assertTrustedUrl(merged.inventoryBaseUrl, merged.allowedHosts);
    assertTrustedUrl(merged.mediaBaseUrl, merged.allowedHosts);
    assertTrustedUrl(merged.storesBaseUrl, merged.allowedHosts);
    assertTrustedUrl(merged.graphQLBaseUrl, merged.allowedHosts);
    const auth = new KiotaAuthProvider(merged);
    this.feed = new FeedClient(merged, auth);
    this.inventory = new InventoryClient(merged, auth);
    this.media = new MediaClient(merged, auth);
    this.stores = new StoresClient(merged, auth);
    this.graphql = new ListingGraphQLClient(new DynamicGraphQLClient(merged), merged);
  }
}
