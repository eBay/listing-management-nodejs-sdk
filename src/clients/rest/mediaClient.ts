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
  createClient as createHeyApiClient,
  createConfig as createHeyApiConfig,
  type Client as HeyApiClient,
} from "../../generated/media/client/index.js";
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
  type GetImageData,
  type CreateVideoData,
  type GetVideoData,
  type UploadVideoData,
  type CreateDocumentData,
  type CreateDocumentFromUrlData,
  type GetDocumentData,
  type UploadDocumentData,
  type DownloadPostOrderDocumentData,
  type RemovePostOrderDocumentData,
  type UploadPostOrderDocumentData,
} from "../../generated/media/index.js";

/** Typed media REST wrapper. One method per operationId over the generated hey-api client. */
export class MediaClient extends GeneratedRestClient<HeyApiClient> {
  constructor(config: ListingManagementConfiguration, auth: KiotaAuthProvider) {
    const baseUrl = config.mediaBaseUrl ?? "https://apim.ebay.com/commerce/media/v1_beta";
    super(createHeyApiClient(createHeyApiConfig({ baseUrl })), auth, config);
  }

  async createImageFromFile(
    body: CreateImageFromFileData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      createImageFromFile({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "multipart/form-data" },
      })
    );
  }

  async createImageFromUrl(
    body: CreateImageFromUrlData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      createImageFromUrl({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getImage(
    imageId: NonNullable<GetImageData["path"]>["image_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getImage({
        client: this.client,
        throwOnError: true,
        path: { image_id: imageId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async createVideo(
    body: CreateVideoData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      createVideo({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getVideo(
    videoId: NonNullable<GetVideoData["path"]>["video_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getVideo({
        client: this.client,
        throwOnError: true,
        path: { video_id: videoId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async uploadVideo(
    videoId: NonNullable<UploadVideoData["path"]>["video_id"],
    contentType: NonNullable<UploadVideoData["headers"]>["Content-Type"],
    contentLength?: NonNullable<UploadVideoData["headers"]>["Content-Length"],
    contentRange?: NonNullable<UploadVideoData["headers"]>["Content-Range"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      uploadVideo({
        client: this.client,
        throwOnError: true,
        path: { video_id: videoId },
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": contentType, ...(contentLength === undefined ? {} : { "Content-Length": contentLength }), ...(contentRange === undefined ? {} : { "Content-Range": contentRange }) },
      })
    );
  }

  async createDocument(
    body: CreateDocumentData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      createDocument({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async createDocumentFromUrl(
    body: CreateDocumentFromUrlData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      createDocumentFromUrl({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getDocument(
    documentId: NonNullable<GetDocumentData["path"]>["document_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getDocument({
        client: this.client,
        throwOnError: true,
        path: { document_id: documentId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async uploadDocument(
    documentId: NonNullable<UploadDocumentData["path"]>["document_id"],
    body: UploadDocumentData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      uploadDocument({
        client: this.client,
        throwOnError: true,
        path: { document_id: documentId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "multipart/form-data" },
      })
    );
  }

  async downloadPostOrderDocument(
    documentId: NonNullable<DownloadPostOrderDocumentData["path"]>["document_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      downloadPostOrderDocument({
        client: this.client,
        throwOnError: true,
        path: { document_id: documentId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async removePostOrderDocument(
    documentId: NonNullable<RemovePostOrderDocumentData["path"]>["document_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      removePostOrderDocument({
        client: this.client,
        throwOnError: true,
        path: { document_id: documentId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async uploadPostOrderDocument(
    body: UploadPostOrderDocumentData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      uploadPostOrderDocument({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "multipart/form-data" },
      })
    );
  }
}
