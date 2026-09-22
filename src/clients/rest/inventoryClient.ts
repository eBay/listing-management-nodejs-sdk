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
import type { KiotaAuthProvider } from "../../configuration/kiotaAuthProvider.js";
import type { RequestOptions } from "../../configuration/requestOptions.js";
import type { ListingManagementConfiguration } from "../../configuration/listingManagementConfiguration.js";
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
export class InventoryClient extends GeneratedRestClient {
  constructor(config: ListingManagementConfiguration, auth: KiotaAuthProvider) {
    super(config.inventoryBaseUrl ?? "https://api.ebay.com/sell/inventory/v1", auth, config);
  }

  async bulkCreateOrReplaceInventoryItem(
    body: BulkCreateOrReplaceInventoryItemData["body"],
    contentLanguage: NonNullable<BulkCreateOrReplaceInventoryItemData["headers"]>["Content-Language"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      bulkCreateOrReplaceInventoryItem({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "application/json", "Content-Language": contentLanguage },
      })
    );
  }

  async bulkGetInventoryItem(
    body: BulkGetInventoryItemData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      bulkGetInventoryItem({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async bulkUpdatePriceQuantity(
    body: BulkUpdatePriceQuantityData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      bulkUpdatePriceQuantity({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getInventoryItem(
    sku: NonNullable<GetInventoryItemData["path"]>["sku"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      getInventoryItem({
        client: this.client,
        throwOnError: true,
        path: { sku },
        headers: this.headers(requestOptions),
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
    return this.run(accessToken, () =>
      createOrReplaceInventoryItem({
        client: this.client,
        throwOnError: true,
        path: { sku },
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "application/json", "Content-Language": contentLanguage },
      })
    );
  }

  async deleteInventoryItem(
    sku: NonNullable<DeleteInventoryItemData["path"]>["sku"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      deleteInventoryItem({
        client: this.client,
        throwOnError: true,
        path: { sku },
        headers: this.headers(requestOptions),
      })
    );
  }

  async getInventoryItems(
    query?: GetInventoryItemsData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      getInventoryItems({
        client: this.client,
        throwOnError: true,
        query,
        headers: this.headers(requestOptions),
      })
    );
  }

  async getProductCompatibility(
    sku: NonNullable<GetProductCompatibilityData["path"]>["sku"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      getProductCompatibility({
        client: this.client,
        throwOnError: true,
        path: { sku },
        headers: this.headers(requestOptions),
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
    return this.run(accessToken, () =>
      createOrReplaceProductCompatibility({
        client: this.client,
        throwOnError: true,
        path: { sku },
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "application/json", "Content-Language": contentLanguage },
      })
    );
  }

  async deleteProductCompatibility(
    sku: NonNullable<DeleteProductCompatibilityData["path"]>["sku"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      deleteProductCompatibility({
        client: this.client,
        throwOnError: true,
        path: { sku },
        headers: this.headers(requestOptions),
      })
    );
  }

  async getInventoryItemGroup(
    inventoryItemGroupKey: NonNullable<GetInventoryItemGroupData["path"]>["inventoryItemGroupKey"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      getInventoryItemGroup({
        client: this.client,
        throwOnError: true,
        path: { inventoryItemGroupKey },
        headers: this.headers(requestOptions),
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
    return this.run(accessToken, () =>
      createOrReplaceInventoryItemGroup({
        client: this.client,
        throwOnError: true,
        path: { inventoryItemGroupKey },
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "application/json", "Content-Language": contentLanguage },
      })
    );
  }

  async deleteInventoryItemGroup(
    inventoryItemGroupKey: NonNullable<DeleteInventoryItemGroupData["path"]>["inventoryItemGroupKey"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      deleteInventoryItemGroup({
        client: this.client,
        throwOnError: true,
        path: { inventoryItemGroupKey },
        headers: this.headers(requestOptions),
      })
    );
  }

  async bulkMigrateListing(
    body: BulkMigrateListingData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      bulkMigrateListing({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getSkuLocationMapping(
    listingId: NonNullable<GetSkuLocationMappingData["path"]>["listingId"],
    sku: NonNullable<GetSkuLocationMappingData["path"]>["sku"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      getSkuLocationMapping({
        client: this.client,
        throwOnError: true,
        path: { listingId, sku },
        headers: this.headers(requestOptions),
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
    return this.run(accessToken, () =>
      createOrReplaceSkuLocationMapping({
        client: this.client,
        throwOnError: true,
        path: { listingId, sku },
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async deleteSkuLocationMapping(
    listingId: NonNullable<DeleteSkuLocationMappingData["path"]>["listingId"],
    sku: NonNullable<DeleteSkuLocationMappingData["path"]>["sku"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      deleteSkuLocationMapping({
        client: this.client,
        throwOnError: true,
        path: { listingId, sku },
        headers: this.headers(requestOptions),
      })
    );
  }

  async bulkCreateOffer(
    body: BulkCreateOfferData["body"],
    contentLanguage: NonNullable<BulkCreateOfferData["headers"]>["Content-Language"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      bulkCreateOffer({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "application/json", "Content-Language": contentLanguage },
      })
    );
  }

  async bulkPublishOffer(
    body: BulkPublishOfferData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      bulkPublishOffer({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getOffers(
    query: GetOffersData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      getOffers({
        client: this.client,
        throwOnError: true,
        query,
        headers: this.headers(requestOptions),
      })
    );
  }

  async createOffer(
    body: CreateOfferData["body"],
    contentLanguage: NonNullable<CreateOfferData["headers"]>["Content-Language"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      createOffer({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "application/json", "Content-Language": contentLanguage },
      })
    );
  }

  async getOffer(
    offerId: NonNullable<GetOfferData["path"]>["offerId"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      getOffer({
        client: this.client,
        throwOnError: true,
        path: { offerId },
        headers: this.headers(requestOptions),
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
    return this.run(accessToken, () =>
      updateOffer({
        client: this.client,
        throwOnError: true,
        path: { offerId },
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "application/json", "Content-Language": contentLanguage },
      })
    );
  }

  async deleteOffer(
    offerId: NonNullable<DeleteOfferData["path"]>["offerId"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      deleteOffer({
        client: this.client,
        throwOnError: true,
        path: { offerId },
        headers: this.headers(requestOptions),
      })
    );
  }

  async getListingFees(
    body: GetListingFeesData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      getListingFees({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async publishOffer(
    offerId: NonNullable<PublishOfferData["path"]>["offerId"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      publishOffer({
        client: this.client,
        throwOnError: true,
        path: { offerId },
        headers: this.headers(requestOptions),
      })
    );
  }

  async publishOfferByInventoryItemGroup(
    body: PublishOfferByInventoryItemGroupData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      publishOfferByInventoryItemGroup({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async withdrawOffer(
    offerId: NonNullable<WithdrawOfferData["path"]>["offerId"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      withdrawOffer({
        client: this.client,
        throwOnError: true,
        path: { offerId },
        headers: this.headers(requestOptions),
      })
    );
  }

  async withdrawOfferByInventoryItemGroup(
    body: WithdrawOfferByInventoryItemGroupData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      withdrawOfferByInventoryItemGroup({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getInventoryLocation(
    merchantLocationKey: NonNullable<GetInventoryLocationData["path"]>["merchantLocationKey"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      getInventoryLocation({
        client: this.client,
        throwOnError: true,
        path: { merchantLocationKey },
        headers: this.headers(requestOptions),
      })
    );
  }

  async createInventoryLocation(
    merchantLocationKey: NonNullable<CreateInventoryLocationData["path"]>["merchantLocationKey"],
    body: CreateInventoryLocationData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      createInventoryLocation({
        client: this.client,
        throwOnError: true,
        path: { merchantLocationKey },
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async deleteInventoryLocation(
    merchantLocationKey: NonNullable<DeleteInventoryLocationData["path"]>["merchantLocationKey"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      deleteInventoryLocation({
        client: this.client,
        throwOnError: true,
        path: { merchantLocationKey },
        headers: this.headers(requestOptions),
      })
    );
  }

  async disableInventoryLocation(
    merchantLocationKey: NonNullable<DisableInventoryLocationData["path"]>["merchantLocationKey"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      disableInventoryLocation({
        client: this.client,
        throwOnError: true,
        path: { merchantLocationKey },
        headers: this.headers(requestOptions),
      })
    );
  }

  async enableInventoryLocation(
    merchantLocationKey: NonNullable<EnableInventoryLocationData["path"]>["merchantLocationKey"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      enableInventoryLocation({
        client: this.client,
        throwOnError: true,
        path: { merchantLocationKey },
        headers: this.headers(requestOptions),
      })
    );
  }

  async getInventoryLocations(
    query?: GetInventoryLocationsData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      getInventoryLocations({
        client: this.client,
        throwOnError: true,
        query,
        headers: this.headers(requestOptions),
      })
    );
  }

  async updateInventoryLocation(
    merchantLocationKey: NonNullable<UpdateInventoryLocationData["path"]>["merchantLocationKey"],
    body: UpdateInventoryLocationData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      updateInventoryLocation({
        client: this.client,
        throwOnError: true,
        path: { merchantLocationKey },
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "application/json" },
      })
    );
  }
}
