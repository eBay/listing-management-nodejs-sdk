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
  getOrderTasks,
  createOrderTask,
  getOrderTask,
  getInventoryTasks,
  createInventoryTask,
  getInventoryTask,
  getSchedules,
  createSchedule,
  getSchedule,
  updateSchedule,
  deleteSchedule,
  getLatestResultFile,
  getScheduleTemplate,
  getScheduleTemplates,
  getTasks,
  createTask,
  getInputFile,
  getResultFile,
  getTask,
  uploadFile,
  getCustomerServiceMetricTasks,
  createCustomerServiceMetricTask,
  getCustomerServiceMetricTask,
  type GetOrderTasksData,
  type CreateOrderTaskData,
  type GetInventoryTasksData,
  type CreateInventoryTaskData,
  type GetSchedulesData,
  type CreateScheduleData,
  type UpdateScheduleData,
  type GetScheduleTemplatesData,
  type GetTasksData,
  type CreateTaskData,
  type UploadFileData,
  type GetCustomerServiceMetricTasksData,
  type CreateCustomerServiceMetricTaskData,
} from "../../generated/feed/index.js";

/** Typed feed REST wrapper. One method per operationId over the generated hey-api client. */
export class FeedClient extends GeneratedRestClient {
  constructor(config: ListingManagementConfiguration, auth: KiotaAuthProvider) {
    super(config.feedBaseUrl ?? "https://api.ebay.com/sell/feed/v1", auth, config);
  }

  async getOrderTasks(
    query?: GetOrderTasksData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      getOrderTasks({
        client: this.client,
        throwOnError: true,
        query,
        headers: this.headers(requestOptions),
      })
    );
  }

  async createOrderTask(
    body: CreateOrderTaskData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      createOrderTask({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getOrderTask(
    taskId: string,
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      getOrderTask({
        client: this.client,
        throwOnError: true,
        path: { task_id: taskId },
        headers: this.headers(requestOptions),
      })
    );
  }

  async getInventoryTasks(
    query: GetInventoryTasksData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      getInventoryTasks({
        client: this.client,
        throwOnError: true,
        query,
        headers: this.headers(requestOptions),
      })
    );
  }

  async createInventoryTask(
    body: CreateInventoryTaskData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      createInventoryTask({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getInventoryTask(
    taskId: string,
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      getInventoryTask({
        client: this.client,
        throwOnError: true,
        path: { task_id: taskId },
        headers: this.headers(requestOptions),
      })
    );
  }

  async getSchedules(
    query: GetSchedulesData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      getSchedules({
        client: this.client,
        throwOnError: true,
        query,
        headers: this.headers(requestOptions),
      })
    );
  }

  async createSchedule(
    body: CreateScheduleData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      createSchedule({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getSchedule(
    scheduleId: string,
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      getSchedule({
        client: this.client,
        throwOnError: true,
        path: { schedule_id: scheduleId },
        headers: this.headers(requestOptions),
      })
    );
  }

  async updateSchedule(
    scheduleId: string,
    body: UpdateScheduleData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      updateSchedule({
        client: this.client,
        throwOnError: true,
        path: { schedule_id: scheduleId },
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async deleteSchedule(
    scheduleId: string,
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      deleteSchedule({
        client: this.client,
        throwOnError: true,
        path: { schedule_id: scheduleId },
        headers: this.headers(requestOptions),
      })
    );
  }

  async getLatestResultFile(
    scheduleId: string,
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      getLatestResultFile({
        client: this.client,
        throwOnError: true,
        path: { schedule_id: scheduleId },
        headers: this.headers(requestOptions),
      })
    );
  }

  async getScheduleTemplate(
    scheduleTemplateId: string,
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      getScheduleTemplate({
        client: this.client,
        throwOnError: true,
        path: { schedule_template_id: scheduleTemplateId },
        headers: this.headers(requestOptions),
      })
    );
  }

  async getScheduleTemplates(
    query: GetScheduleTemplatesData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      getScheduleTemplates({
        client: this.client,
        throwOnError: true,
        query,
        headers: this.headers(requestOptions),
      })
    );
  }

  async getTasks(
    query?: GetTasksData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      getTasks({
        client: this.client,
        throwOnError: true,
        query,
        headers: this.headers(requestOptions),
      })
    );
  }

  async createTask(
    body: CreateTaskData["body"],
    xEbayCMarketplaceId: string,
    acceptLanguage?: string,
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      createTask({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "application/json", "X-EBAY-C-MARKETPLACE-ID": xEbayCMarketplaceId, ...(acceptLanguage === undefined ? {} : { "Accept-Language": acceptLanguage }) },
      })
    );
  }

  async getInputFile(
    taskId: string,
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      getInputFile({
        client: this.client,
        throwOnError: true,
        path: { task_id: taskId },
        headers: this.headers(requestOptions),
      })
    );
  }

  async getResultFile(
    taskId: string,
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      getResultFile({
        client: this.client,
        throwOnError: true,
        path: { task_id: taskId },
        headers: this.headers(requestOptions),
      })
    );
  }

  async getTask(
    taskId: string,
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      getTask({
        client: this.client,
        throwOnError: true,
        path: { task_id: taskId },
        headers: this.headers(requestOptions),
      })
    );
  }

  async uploadFile(
    taskId: string,
    body: UploadFileData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      uploadFile({
        client: this.client,
        throwOnError: true,
        path: { task_id: taskId },
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "multipart/form-data" },
      })
    );
  }

  async getCustomerServiceMetricTasks(
    query: GetCustomerServiceMetricTasksData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      getCustomerServiceMetricTasks({
        client: this.client,
        throwOnError: true,
        query,
        headers: this.headers(requestOptions),
      })
    );
  }

  async createCustomerServiceMetricTask(
    body: CreateCustomerServiceMetricTaskData["body"],
    acceptLanguage: string,
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      createCustomerServiceMetricTask({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "application/json", "Accept-Language": acceptLanguage },
      })
    );
  }

  async getCustomerServiceMetricTask(
    taskId: string,
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      getCustomerServiceMetricTask({
        client: this.client,
        throwOnError: true,
        path: { task_id: taskId },
        headers: this.headers(requestOptions),
      })
    );
  }
}
