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

import { GeneratedRestClient } from "./generatedRestClient.js";
import { assertTrustedUrl } from "../../configuration/allowedHosts.js";
import type { KiotaAuthProvider } from "../../configuration/kiotaAuthProvider.js";
import type { RequestOptions } from "../../configuration/requestOptions.js";
import type { ListingManagementConfiguration } from "../../configuration/listingManagementConfiguration.js";
import {
  createClient as createHeyApiClient,
  createConfig as createHeyApiConfig,
  type Client as HeyApiClient,
} from "../../generated/inventory/client/index.js";
import {
  bulkCreateOrReplaceInventoryItem,
  bulkGetInventoryItem,
  bulkUpdatePriceQuantity,
  getInventoryItem,
  createOrReplaceInventoryItem,
  deleteInventoryItem,
  getInventoryItems,
  getProductCompatibility,
  createOrReplaceProductCompatibility,
  deleteProductCompatibility,
  getInventoryItemGroup,
  createOrReplaceInventoryItemGroup,
  deleteInventoryItemGroup,
  bulkMigrateListing,
  getSkuLocationMapping,
  createOrReplaceSkuLocationMapping,
  deleteSkuLocationMapping,
  bulkCreateOffer,
  bulkPublishOffer,
  getOffers,
  createOffer,
  getOffer,
  updateOffer,
  deleteOffer,
  getListingFees,
  publishOffer,
  publishOfferByInventoryItemGroup,
  withdrawOffer,
  withdrawOfferByInventoryItemGroup,
  getInventoryLocation,
  createInventoryLocation,
  deleteInventoryLocation,
  disableInventoryLocation,
  enableInventoryLocation,
  getInventoryLocations,
  updateInventoryLocation,
  type BulkCreateOrReplaceInventoryItemData,
  type BulkGetInventoryItemData,
  type BulkUpdatePriceQuantityData,
  type GetInventoryItemData,
  type CreateOrReplaceInventoryItemData,
  type DeleteInventoryItemData,
  type GetInventoryItemsData,
  type GetProductCompatibilityData,
  type CreateOrReplaceProductCompatibilityData,
  type DeleteProductCompatibilityData,
  type GetInventoryItemGroupData,
  type CreateOrReplaceInventoryItemGroupData,
  type DeleteInventoryItemGroupData,
  type BulkMigrateListingData,
  type GetSkuLocationMappingData,
  type CreateOrReplaceSkuLocationMappingData,
  type DeleteSkuLocationMappingData,
  type BulkCreateOfferData,
  type BulkPublishOfferData,
  type GetOffersData,
  type CreateOfferData,
  type GetOfferData,
  type UpdateOfferData,
  type DeleteOfferData,
  type GetListingFeesData,
  type PublishOfferData,
  type PublishOfferByInventoryItemGroupData,
  type WithdrawOfferData,
  type WithdrawOfferByInventoryItemGroupData,
  type GetInventoryLocationData,
  type CreateInventoryLocationData,
  type DeleteInventoryLocationData,
  type DisableInventoryLocationData,
  type EnableInventoryLocationData,
  type GetInventoryLocationsData,
  type UpdateInventoryLocationData,
} from "../../generated/inventory/index.js";

/** Typed inventory REST wrapper. One method per operationId over the generated hey-api client. */
export class InventoryClient extends GeneratedRestClient<HeyApiClient> {
  constructor(config: ListingManagementConfiguration, auth: KiotaAuthProvider) {
    const baseUrl = config.inventoryBaseUrl ?? "https://api.ebay.com/sell/inventory/v1";
    assertTrustedUrl(baseUrl, config.allowedHosts);
    super(createHeyApiClient(createHeyApiConfig({ baseUrl })), auth, config, baseUrl);
  }

  async bulkCreateOrReplaceInventoryItem(
    body: BulkCreateOrReplaceInventoryItemData["body"],
    contentLanguage: NonNullable<BulkCreateOrReplaceInventoryItemData["headers"]>["Content-Language"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      bulkCreateOrReplaceInventoryItem({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json", "Content-Language": contentLanguage },
      })
    );
  }

  async bulkGetInventoryItem(
    body: BulkGetInventoryItemData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      bulkGetInventoryItem({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async bulkUpdatePriceQuantity(
    body: BulkUpdatePriceQuantityData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      bulkUpdatePriceQuantity({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getInventoryItem(
    sku: NonNullable<GetInventoryItemData["path"]>["sku"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getInventoryItem({
        client: this.client,
        throwOnError: true,
        path: { sku },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async createOrReplaceInventoryItem(
    sku: NonNullable<CreateOrReplaceInventoryItemData["path"]>["sku"],
    body: CreateOrReplaceInventoryItemData["body"],
    contentLanguage: NonNullable<CreateOrReplaceInventoryItemData["headers"]>["Content-Language"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      createOrReplaceInventoryItem({
        client: this.client,
        throwOnError: true,
        path: { sku },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json", "Content-Language": contentLanguage },
      })
    );
  }

  async deleteInventoryItem(
    sku: NonNullable<DeleteInventoryItemData["path"]>["sku"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      deleteInventoryItem({
        client: this.client,
        throwOnError: true,
        path: { sku },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async getInventoryItems(
    query?: GetInventoryItemsData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getInventoryItems({
        client: this.client,
        throwOnError: true,
        query,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async getProductCompatibility(
    sku: NonNullable<GetProductCompatibilityData["path"]>["sku"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getProductCompatibility({
        client: this.client,
        throwOnError: true,
        path: { sku },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async createOrReplaceProductCompatibility(
    sku: NonNullable<CreateOrReplaceProductCompatibilityData["path"]>["sku"],
    body: CreateOrReplaceProductCompatibilityData["body"],
    contentLanguage: NonNullable<CreateOrReplaceProductCompatibilityData["headers"]>["Content-Language"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      createOrReplaceProductCompatibility({
        client: this.client,
        throwOnError: true,
        path: { sku },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json", "Content-Language": contentLanguage },
      })
    );
  }

  async deleteProductCompatibility(
    sku: NonNullable<DeleteProductCompatibilityData["path"]>["sku"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      deleteProductCompatibility({
        client: this.client,
        throwOnError: true,
        path: { sku },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async getInventoryItemGroup(
    inventoryItemGroupKey: NonNullable<GetInventoryItemGroupData["path"]>["inventoryItemGroupKey"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getInventoryItemGroup({
        client: this.client,
        throwOnError: true,
        path: { inventoryItemGroupKey },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async createOrReplaceInventoryItemGroup(
    inventoryItemGroupKey: NonNullable<CreateOrReplaceInventoryItemGroupData["path"]>["inventoryItemGroupKey"],
    body: CreateOrReplaceInventoryItemGroupData["body"],
    contentLanguage: NonNullable<CreateOrReplaceInventoryItemGroupData["headers"]>["Content-Language"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      createOrReplaceInventoryItemGroup({
        client: this.client,
        throwOnError: true,
        path: { inventoryItemGroupKey },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json", "Content-Language": contentLanguage },
      })
    );
  }

  async deleteInventoryItemGroup(
    inventoryItemGroupKey: NonNullable<DeleteInventoryItemGroupData["path"]>["inventoryItemGroupKey"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      deleteInventoryItemGroup({
        client: this.client,
        throwOnError: true,
        path: { inventoryItemGroupKey },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async bulkMigrateListing(
    body: BulkMigrateListingData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      bulkMigrateListing({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getSkuLocationMapping(
    listingId: NonNullable<GetSkuLocationMappingData["path"]>["listingId"],
    sku: NonNullable<GetSkuLocationMappingData["path"]>["sku"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getSkuLocationMapping({
        client: this.client,
        throwOnError: true,
        path: { listingId, sku },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async createOrReplaceSkuLocationMapping(
    listingId: NonNullable<CreateOrReplaceSkuLocationMappingData["path"]>["listingId"],
    sku: NonNullable<CreateOrReplaceSkuLocationMappingData["path"]>["sku"],
    body: CreateOrReplaceSkuLocationMappingData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      createOrReplaceSkuLocationMapping({
        client: this.client,
        throwOnError: true,
        path: { listingId, sku },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async deleteSkuLocationMapping(
    listingId: NonNullable<DeleteSkuLocationMappingData["path"]>["listingId"],
    sku: NonNullable<DeleteSkuLocationMappingData["path"]>["sku"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      deleteSkuLocationMapping({
        client: this.client,
        throwOnError: true,
        path: { listingId, sku },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async bulkCreateOffer(
    body: BulkCreateOfferData["body"],
    contentLanguage: NonNullable<BulkCreateOfferData["headers"]>["Content-Language"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      bulkCreateOffer({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json", "Content-Language": contentLanguage },
      })
    );
  }

  async bulkPublishOffer(
    body: BulkPublishOfferData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      bulkPublishOffer({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getOffers(
    query: GetOffersData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getOffers({
        client: this.client,
        throwOnError: true,
        query,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async createOffer(
    body: CreateOfferData["body"],
    contentLanguage: NonNullable<CreateOfferData["headers"]>["Content-Language"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      createOffer({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json", "Content-Language": contentLanguage },
      })
    );
  }

  async getOffer(
    offerId: NonNullable<GetOfferData["path"]>["offerId"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getOffer({
        client: this.client,
        throwOnError: true,
        path: { offerId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async updateOffer(
    offerId: NonNullable<UpdateOfferData["path"]>["offerId"],
    body: UpdateOfferData["body"],
    contentLanguage: NonNullable<UpdateOfferData["headers"]>["Content-Language"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      updateOffer({
        client: this.client,
        throwOnError: true,
        path: { offerId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json", "Content-Language": contentLanguage },
      })
    );
  }

  async deleteOffer(
    offerId: NonNullable<DeleteOfferData["path"]>["offerId"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      deleteOffer({
        client: this.client,
        throwOnError: true,
        path: { offerId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async getListingFees(
    body: GetListingFeesData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getListingFees({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async publishOffer(
    offerId: NonNullable<PublishOfferData["path"]>["offerId"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      publishOffer({
        client: this.client,
        throwOnError: true,
        path: { offerId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async publishOfferByInventoryItemGroup(
    body: PublishOfferByInventoryItemGroupData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      publishOfferByInventoryItemGroup({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async withdrawOffer(
    offerId: NonNullable<WithdrawOfferData["path"]>["offerId"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      withdrawOffer({
        client: this.client,
        throwOnError: true,
        path: { offerId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async withdrawOfferByInventoryItemGroup(
    body: WithdrawOfferByInventoryItemGroupData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      withdrawOfferByInventoryItemGroup({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getInventoryLocation(
    merchantLocationKey: NonNullable<GetInventoryLocationData["path"]>["merchantLocationKey"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getInventoryLocation({
        client: this.client,
        throwOnError: true,
        path: { merchantLocationKey },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async createInventoryLocation(
    merchantLocationKey: NonNullable<CreateInventoryLocationData["path"]>["merchantLocationKey"],
    body: CreateInventoryLocationData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      createInventoryLocation({
        client: this.client,
        throwOnError: true,
        path: { merchantLocationKey },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async deleteInventoryLocation(
    merchantLocationKey: NonNullable<DeleteInventoryLocationData["path"]>["merchantLocationKey"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      deleteInventoryLocation({
        client: this.client,
        throwOnError: true,
        path: { merchantLocationKey },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async disableInventoryLocation(
    merchantLocationKey: NonNullable<DisableInventoryLocationData["path"]>["merchantLocationKey"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      disableInventoryLocation({
        client: this.client,
        throwOnError: true,
        path: { merchantLocationKey },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async enableInventoryLocation(
    merchantLocationKey: NonNullable<EnableInventoryLocationData["path"]>["merchantLocationKey"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      enableInventoryLocation({
        client: this.client,
        throwOnError: true,
        path: { merchantLocationKey },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async getInventoryLocations(
    query?: GetInventoryLocationsData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getInventoryLocations({
        client: this.client,
        throwOnError: true,
        query,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async updateInventoryLocation(
    merchantLocationKey: NonNullable<UpdateInventoryLocationData["path"]>["merchantLocationKey"],
    body: UpdateInventoryLocationData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      updateInventoryLocation({
        client: this.client,
        throwOnError: true,
        path: { merchantLocationKey },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }
}
