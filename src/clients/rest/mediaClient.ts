import { GeneratedRestClient } from "./generatedRestClient.js";
import { ListingManagementConfiguration } from "../../configuration/listingManagementConfiguration.js";
import { KiotaAuthProvider } from "../../configuration/kiotaAuthProvider.js";
import { RequestOptions } from "../../configuration/requestOptions.js";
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
  type CreateImageFromFileData,
  type CreateImageFromUrlData,
  type CreateVideoData,
  type UploadVideoData,
  type CreateDocumentData,
  type CreateDocumentFromUrlData,
  type UploadDocumentData,
} from "../../generated/media/index.js";

// Typed Media REST wrapper — one method per operationId, delegating to the
// generated @hey-api SDK. Mirrors com.ebay.listingmanagement.clients.rest.MediaClient.
export class MediaClient extends GeneratedRestClient {
  constructor(config: ListingManagementConfiguration, auth: KiotaAuthProvider) {
    const baseUrl = config.mediaBaseUrl || "https://apim.ebay.com/commerce/media/v1_beta";
    super(baseUrl, auth, config);
  }

  // --- images ------------------------------------------------------------

  async createImageFromFile(body?: FormData, accessToken?: string, requestOptions?: RequestOptions) {
    return this.run(accessToken, () =>
      createImageFromFile({
        client: this.client,
        throwOnError: true,
        body: body as CreateImageFromFileData["body"],
        headers: { ...this.headers(requestOptions), "Content-Type": "multipart/form-data" },
      })
    );
  }

  async createImageFromUrl(body: CreateImageFromUrlData["body"], accessToken?: string, requestOptions?: RequestOptions) {
    return this.run(accessToken, () =>
      createImageFromUrl({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getImage(imageId: string, accessToken?: string, requestOptions?: RequestOptions) {
    return this.run(accessToken, () =>
      getImage({ client: this.client, throwOnError: true, path: { image_id: imageId }, headers: this.headers(requestOptions) })
    );
  }

  // --- videos ------------------------------------------------------------

  async createVideo(body: CreateVideoData["body"], accessToken?: string, requestOptions?: RequestOptions) {
    return this.run(accessToken, () =>
      createVideo({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getVideo(videoId: string, accessToken?: string, requestOptions?: RequestOptions) {
    return this.run(accessToken, () =>
      getVideo({ client: this.client, throwOnError: true, path: { video_id: videoId }, headers: this.headers(requestOptions) })
    );
  }

  async uploadVideo(
    videoId: string,
    body: UploadVideoData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      uploadVideo({
        client: this.client,
        throwOnError: true,
        path: { video_id: videoId },
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "application/octet-stream" },
      })
    );
  }

  // --- documents ---------------------------------------------------------

  async createDocument(body: CreateDocumentData["body"], accessToken?: string, requestOptions?: RequestOptions) {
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

  async getDocument(documentId: string, accessToken?: string, requestOptions?: RequestOptions) {
    return this.run(accessToken, () =>
      getDocument({ client: this.client, throwOnError: true, path: { document_id: documentId }, headers: this.headers(requestOptions) })
    );
  }

  async uploadDocument(documentId: string, body?: FormData, accessToken?: string, requestOptions?: RequestOptions) {
    return this.run(accessToken, () =>
      uploadDocument({
        client: this.client,
        throwOnError: true,
        path: { document_id: documentId },
        body: body as UploadDocumentData["body"],
        headers: { ...this.headers(requestOptions), "Content-Type": "multipart/form-data" },
      })
    );
  }

  // --- post-order documents ------------------------------------------------

  async downloadPostOrderDocument(documentId: string, accessToken?: string, requestOptions?: RequestOptions) {
    // TODO: Implement when generated post_order operations are available
    // This method downloads a post-order document by its ID.
    throw new Error("downloadPostOrderDocumentAsync is not yet implemented");
  }

  async removePostOrderDocument(documentId: string, accessToken?: string, requestOptions?: RequestOptions) {
    // TODO: Implement when generated post_order operations are available
    // This method deletes a post-order document by its ID.
    throw new Error("removePostOrderDocumentAsync is not yet implemented");
  }

  async uploadPostOrderDocument(body?: FormData, accessToken?: string, requestOptions?: RequestOptions) {
    // TODO: Implement when generated post_order operations are available
    // This method uploads a document for post-order processes.
    throw new Error("uploadPostOrderDocumentAsync is not yet implemented");
  }
}
