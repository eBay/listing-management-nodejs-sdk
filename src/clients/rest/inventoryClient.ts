import { GeneratedRestClient } from "./generatedRestClient.js";
import { ListingManagementConfiguration } from "../../configuration/listingManagementConfiguration.js";
import { KiotaAuthProvider } from "../../configuration/kiotaAuthProvider.js";
import { RequestOptions } from "../../configuration/requestOptions.js";
import {
  bulkCreateOrReplaceInventoryItem,
  bulkGetInventoryItem,
  bulkUpdatePriceQuantity,
  getInventoryItems,
  getInventoryItem,
  createOrReplaceInventoryItem,
  deleteInventoryItem,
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
  getInventoryLocations,
  getInventoryLocation,
  disableInventoryLocation,
  enableInventoryLocation,
  updateInventoryLocation,
  type BulkCreateOrReplaceInventoryItemData,
  type BulkGetInventoryItemData,
  type BulkUpdatePriceQuantityData,
  type GetInventoryItemsData,
  type CreateOrReplaceInventoryItemData,
  type CreateOrReplaceProductCompatibilityData,
  type CreateOrReplaceInventoryItemGroupData,
  type BulkMigrateListingData,
  type CreateOrReplaceSkuLocationMappingData,
  type BulkCreateOfferData,
  type BulkPublishOfferData,
  type GetOffersData,
  type CreateOfferData,
  type UpdateOfferData,
  type GetListingFeesData,
  type PublishOfferByInventoryItemGroupData,
  type WithdrawOfferByInventoryItemGroupData,
  type GetInventoryLocationsData,
  type UpdateInventoryLocationData,
} from "../../generated/inventory/index.js";

// Typed Inventory REST wrapper — one method per operationId, delegating to the
// generated @hey-api SDK. Mirrors com.ebay.listingmanagement.clients.rest.InventoryClient.
export class InventoryClient extends GeneratedRestClient {
  constructor(config: ListingManagementConfiguration, auth: KiotaAuthProvider) {
    const baseUrl = config.inventoryBaseUrl || "https://api.ebay.com/sell/inventory/v1";
    super(baseUrl, auth, config);
  }

  // --- inventory items ---------------------------------------------------

  async bulkCreateOrReplaceInventoryItem(
    body: BulkCreateOrReplaceInventoryItemData["body"],
    contentLanguage: string,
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

  async bulkGetInventoryItem(body: BulkGetInventoryItemData["body"], accessToken?: string, requestOptions?: RequestOptions) {
    return this.run(accessToken, () =>
      bulkGetInventoryItem({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async bulkUpdatePriceQuantity(body: BulkUpdatePriceQuantityData["body"], accessToken?: string, requestOptions?: RequestOptions) {
    return this.run(accessToken, () =>
      bulkUpdatePriceQuantity({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getInventoryItems(query?: GetInventoryItemsData["query"], accessToken?: string, requestOptions?: RequestOptions) {
    return this.run(accessToken, () =>
      getInventoryItems({ client: this.client, throwOnError: true, query, headers: this.headers(requestOptions) })
    );
  }

  async getInventoryItem(sku: string, accessToken?: string, requestOptions?: RequestOptions) {
    return this.run(accessToken, () =>
      getInventoryItem({ client: this.client, throwOnError: true, path: { sku }, headers: this.headers(requestOptions) })
    );
  }

  async createOrReplaceInventoryItem(
    sku: string,
    body: CreateOrReplaceInventoryItemData["body"],
    contentLanguage: string,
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

  async deleteInventoryItem(sku: string, accessToken?: string, requestOptions?: RequestOptions) {
    return this.run(accessToken, () =>
      deleteInventoryItem({ client: this.client, throwOnError: true, path: { sku }, headers: this.headers(requestOptions) })
    );
  }

  // --- product compatibility ---------------------------------------------

  async getProductCompatibility(sku: string, accessToken?: string, requestOptions?: RequestOptions) {
    return this.run(accessToken, () =>
      getProductCompatibility({ client: this.client, throwOnError: true, path: { sku }, headers: this.headers(requestOptions) })
    );
  }

  async createOrReplaceProductCompatibility(
    sku: string,
    body: CreateOrReplaceProductCompatibilityData["body"],
    contentLanguage: string,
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

  async deleteProductCompatibility(sku: string, accessToken?: string, requestOptions?: RequestOptions) {
    return this.run(accessToken, () =>
      deleteProductCompatibility({ client: this.client, throwOnError: true, path: { sku }, headers: this.headers(requestOptions) })
    );
  }

  // --- inventory item groups ---------------------------------------------

  async getInventoryItemGroup(inventoryItemGroupKey: string, accessToken?: string, requestOptions?: RequestOptions) {
    return this.run(accessToken, () =>
      getInventoryItemGroup({ client: this.client, throwOnError: true, path: { inventoryItemGroupKey }, headers: this.headers(requestOptions) })
    );
  }

  async createOrReplaceInventoryItemGroup(
    inventoryItemGroupKey: string,
    body: CreateOrReplaceInventoryItemGroupData["body"],
    contentLanguage: string,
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

  async deleteInventoryItemGroup(inventoryItemGroupKey: string, accessToken?: string, requestOptions?: RequestOptions) {
    return this.run(accessToken, () =>
      deleteInventoryItemGroup({ client: this.client, throwOnError: true, path: { inventoryItemGroupKey }, headers: this.headers(requestOptions) })
    );
  }

  async bulkMigrateListing(body: BulkMigrateListingData["body"], accessToken?: string, requestOptions?: RequestOptions) {
    return this.run(accessToken, () =>
      bulkMigrateListing({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  // --- sku location mapping ----------------------------------------------

  async getSkuLocationMapping(listingId: string, sku: string, accessToken?: string, requestOptions?: RequestOptions) {
    return this.run(accessToken, () =>
      getSkuLocationMapping({ client: this.client, throwOnError: true, path: { listingId, sku }, headers: this.headers(requestOptions) })
    );
  }

  async createOrReplaceSkuLocationMapping(
    listingId: string,
    sku: string,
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

  async deleteSkuLocationMapping(listingId: string, sku: string, accessToken?: string, requestOptions?: RequestOptions) {
    return this.run(accessToken, () =>
      deleteSkuLocationMapping({ client: this.client, throwOnError: true, path: { listingId, sku }, headers: this.headers(requestOptions) })
    );
  }

  // --- offers ------------------------------------------------------------

  async bulkCreateOffer(
    body: BulkCreateOfferData["body"],
    contentLanguage: string,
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

  async bulkPublishOffer(body: BulkPublishOfferData["body"], accessToken?: string, requestOptions?: RequestOptions) {
    return this.run(accessToken, () =>
      bulkPublishOffer({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getOffers(query?: GetOffersData["query"], accessToken?: string, requestOptions?: RequestOptions) {
    return this.run(accessToken, () =>
      getOffers({ client: this.client, throwOnError: true, query: query!, headers: this.headers(requestOptions) })
    );
  }

  async createOffer(
    body: CreateOfferData["body"],
    contentLanguage: string,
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

  async getOffer(offerId: string, accessToken?: string, requestOptions?: RequestOptions) {
    return this.run(accessToken, () =>
      getOffer({ client: this.client, throwOnError: true, path: { offerId }, headers: this.headers(requestOptions) })
    );
  }

  async updateOffer(
    offerId: string,
    body: UpdateOfferData["body"],
    contentLanguage: string,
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

  async deleteOffer(offerId: string, accessToken?: string, requestOptions?: RequestOptions) {
    return this.run(accessToken, () =>
      deleteOffer({ client: this.client, throwOnError: true, path: { offerId }, headers: this.headers(requestOptions) })
    );
  }

  async getListingFees(body: GetListingFeesData["body"], accessToken?: string, requestOptions?: RequestOptions) {
    return this.run(accessToken, () =>
      getListingFees({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async publishOffer(offerId: string, accessToken?: string, requestOptions?: RequestOptions) {
    return this.run(accessToken, () =>
      publishOffer({ client: this.client, throwOnError: true, path: { offerId }, headers: this.headers(requestOptions) })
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

  async withdrawOffer(offerId: string, accessToken?: string, requestOptions?: RequestOptions) {
    return this.run(accessToken, () =>
      withdrawOffer({ client: this.client, throwOnError: true, path: { offerId }, headers: this.headers(requestOptions) })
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

  // --- inventory locations -----------------------------------------------

  async getInventoryLocations(query?: GetInventoryLocationsData["query"], accessToken?: string, requestOptions?: RequestOptions) {
    return this.run(accessToken, () =>
      getInventoryLocations({ client: this.client, throwOnError: true, query, headers: this.headers(requestOptions) })
    );
  }

  async getInventoryLocation(merchantLocationKey: string, accessToken?: string, requestOptions?: RequestOptions) {
    return this.run(accessToken, () =>
      getInventoryLocation({ client: this.client, throwOnError: true, path: { merchantLocationKey }, headers: this.headers(requestOptions) })
    );
  }

  async disableInventoryLocation(merchantLocationKey: string, accessToken?: string, requestOptions?: RequestOptions) {
    return this.run(accessToken, () =>
      disableInventoryLocation({ client: this.client, throwOnError: true, path: { merchantLocationKey }, headers: this.headers(requestOptions) })
    );
  }

  async enableInventoryLocation(merchantLocationKey: string, accessToken?: string, requestOptions?: RequestOptions) {
    return this.run(accessToken, () =>
      enableInventoryLocation({ client: this.client, throwOnError: true, path: { merchantLocationKey }, headers: this.headers(requestOptions) })
    );
  }

  async updateInventoryLocation(
    merchantLocationKey: string,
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
