import { GeneratedRestClient } from "./generatedRestClient.js";
import { ListingManagementConfiguration } from "../../configuration/listingManagementConfiguration.js";
import { KiotaAuthProvider } from "../../configuration/kiotaAuthProvider.js";
import { RequestOptions } from "../../configuration/requestOptions.js";
import {
  getStore,
  getStoreCategories,
  addStoreCategory,
  renameStoreCategory,
  deleteStoreCategory,
  moveStoreCategory,
  getStoreTasks,
  getStoreTask,
  type GetStoreData,
  type GetStoreCategoriesData,
  type AddStoreCategoryData,
  type RenameStoreCategoryData,
  type DeleteStoreCategoryData,
  type MoveStoreCategoryData,
  type GetStoreTasksData,
} from "../../generated/stores/index.js";

// Typed Stores REST wrapper — one method per operationId, delegating to the
// generated @hey-api SDK. Mirrors com.ebay.listingmanagement.clients.rest.StoresClient.
export class StoresClient extends GeneratedRestClient {
  constructor(config: ListingManagementConfiguration, auth: KiotaAuthProvider) {
    const baseUrl = config.storesBaseUrl || "https://api.ebay.com/sell/stores/v1";
    super(baseUrl, auth, config);
  }

  async getStore(query?: GetStoreData["query"], accessToken?: string, requestOptions?: RequestOptions) {
    return this.run(accessToken, () =>
      getStore({ client: this.client, throwOnError: true, query, headers: this.headers(requestOptions) })
    );
  }

  async getStoreCategories(query?: GetStoreCategoriesData["query"], accessToken?: string, requestOptions?: RequestOptions) {
    return this.run(accessToken, () =>
      getStoreCategories({ client: this.client, throwOnError: true, query, headers: this.headers(requestOptions) })
    );
  }

  async addStoreCategory(body: AddStoreCategoryData["body"], accessToken?: string, requestOptions?: RequestOptions) {
    return this.run(accessToken, () =>
      addStoreCategory({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async renameStoreCategory(
    categoryId: string,
    body: RenameStoreCategoryData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      renameStoreCategory({
        client: this.client,
        throwOnError: true,
        path: { category_id: categoryId },
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async deleteStoreCategory(
    categoryId: string,
    body?: DeleteStoreCategoryData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      deleteStoreCategory({
        client: this.client,
        throwOnError: true,
        path: { category_id: categoryId },
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async moveStoreCategory(body: MoveStoreCategoryData["body"], accessToken?: string, requestOptions?: RequestOptions) {
    return this.run(accessToken, () =>
      moveStoreCategory({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getStoreTasks(query?: GetStoreTasksData["query"], accessToken?: string, requestOptions?: RequestOptions) {
    return this.run(accessToken, () =>
      getStoreTasks({ client: this.client, throwOnError: true, query, headers: this.headers(requestOptions) })
    );
  }

  async getStoreTask(taskId: string, accessToken?: string, requestOptions?: RequestOptions) {
    return this.run(accessToken, () =>
      getStoreTask({ client: this.client, throwOnError: true, path: { task_id: taskId }, headers: this.headers(requestOptions) })
    );
  }
}
