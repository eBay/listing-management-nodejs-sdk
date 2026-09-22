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
  createImageFromFile,
  createImageFromUrl,
  getImage,
  createVideo,
  getVideo,
  uploadVideo,
  createDocument,
  createDocumentFromUrl,
  getDocument,
  uploadDocument,
  downloadPostOrderDocument,
  removePostOrderDocument,
  uploadPostOrderDocument,
  type CreateImageFromFileData,
  type CreateImageFromUrlData,
  type CreateVideoData,
  type CreateDocumentData,
  type CreateDocumentFromUrlData,
  type UploadDocumentData,
  type UploadPostOrderDocumentData,
} from "../../generated/media/index.js";

/** Typed media REST wrapper. One method per operationId over the generated hey-api client. */
export class MediaClient extends GeneratedRestClient {
  constructor(config: ListingManagementConfiguration, auth: KiotaAuthProvider) {
    super(config.mediaBaseUrl ?? "https://apim.ebay.com/commerce/media/v1_beta", auth, config);
  }

  async createImageFromFile(
    body: CreateImageFromFileData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      createImageFromFile({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "multipart/form-data" },
      })
    );
  }

  async createImageFromUrl(
    body: CreateImageFromUrlData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      createImageFromUrl({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getImage(
    imageId: string,
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      getImage({
        client: this.client,
        throwOnError: true,
        path: { image_id: imageId },
        headers: this.headers(requestOptions),
      })
    );
  }

  async createVideo(
    body: CreateVideoData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      createVideo({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getVideo(
    videoId: string,
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      getVideo({
        client: this.client,
        throwOnError: true,
        path: { video_id: videoId },
        headers: this.headers(requestOptions),
      })
    );
  }

  async uploadVideo(
    videoId: string,
    contentType: string,
    contentLength?: string,
    contentRange?: string,
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      uploadVideo({
        client: this.client,
        throwOnError: true,
        path: { video_id: videoId },
        headers: { ...this.headers(requestOptions), "Content-Type": contentType, ...(contentLength === undefined ? {} : { "Content-Length": contentLength }), ...(contentRange === undefined ? {} : { "Content-Range": contentRange }) },
      })
    );
  }

  async createDocument(
    body: CreateDocumentData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      createDocument({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async createDocumentFromUrl(
    body: CreateDocumentFromUrlData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      createDocumentFromUrl({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getDocument(
    documentId: string,
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      getDocument({
        client: this.client,
        throwOnError: true,
        path: { document_id: documentId },
        headers: this.headers(requestOptions),
      })
    );
  }

  async uploadDocument(
    documentId: string,
    body: UploadDocumentData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      uploadDocument({
        client: this.client,
        throwOnError: true,
        path: { document_id: documentId },
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "multipart/form-data" },
      })
    );
  }

  async downloadPostOrderDocument(
    documentId: string,
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      downloadPostOrderDocument({
        client: this.client,
        throwOnError: true,
        path: { document_id: documentId },
        headers: this.headers(requestOptions),
      })
    );
  }

  async removePostOrderDocument(
    documentId: string,
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      removePostOrderDocument({
        client: this.client,
        throwOnError: true,
        path: { document_id: documentId },
        headers: this.headers(requestOptions),
      })
    );
  }

  async uploadPostOrderDocument(
    body: UploadPostOrderDocumentData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      uploadPostOrderDocument({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "multipart/form-data" },
      })
    );
  }
}
