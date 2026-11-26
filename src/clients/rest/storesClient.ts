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
} from "../../generated/stores/client/index.js";
import {
  getStoreCategories,
  addStoreCategory,
  renameStoreCategory,
  deleteStoreCategory,
  getStore,
  getStoreTask,
  getStoreTasks,
  moveStoreCategory,
  type AddStoreCategoryData,
  type RenameStoreCategoryData,
  type DeleteStoreCategoryData,
  type GetStoreTaskData,
  type MoveStoreCategoryData,
} from "../../generated/stores/index.js";

/** Typed stores REST wrapper. One method per operationId over the generated hey-api client. */
export class StoresClient extends GeneratedRestClient<HeyApiClient> {
  constructor(config: ListingManagementConfiguration, auth: KiotaAuthProvider) {
    const baseUrl = config.storesBaseUrl ?? "https://api.ebay.com/sell/stores/v1";
    assertTrustedUrl(baseUrl, config.allowedHosts);
    super(createHeyApiClient(createHeyApiConfig({ baseUrl })), auth, config, baseUrl);
  }

  async getStoreCategories(
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getStoreCategories({
        client: this.client,
        throwOnError: true,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async addStoreCategory(
    body: AddStoreCategoryData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      addStoreCategory({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async renameStoreCategory(
    categoryId: NonNullable<RenameStoreCategoryData["path"]>["category_id"],
    body: RenameStoreCategoryData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      renameStoreCategory({
        client: this.client,
        throwOnError: true,
        path: { category_id: categoryId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async deleteStoreCategory(
    categoryId: NonNullable<DeleteStoreCategoryData["path"]>["category_id"],
    body: DeleteStoreCategoryData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      deleteStoreCategory({
        client: this.client,
        throwOnError: true,
        path: { category_id: categoryId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getStore(
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getStore({
        client: this.client,
        throwOnError: true,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async getStoreTask(
    taskId: NonNullable<GetStoreTaskData["path"]>["task_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getStoreTask({
        client: this.client,
        throwOnError: true,
        path: { task_id: taskId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async getStoreTasks(
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getStoreTasks({
        client: this.client,
        throwOnError: true,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async moveStoreCategory(
    body: MoveStoreCategoryData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      moveStoreCategory({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }
}
