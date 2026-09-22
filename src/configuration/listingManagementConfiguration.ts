import { RequestOptions } from "./requestOptions.js";

// SDK configuration: access token, base URLs, default headers.
// Mirrors com.ebay.listingmanagement.configuration.ListingManagementConfiguration
export type ListingManagementConfiguration = {
  accessToken?: string;
  allowedHosts?: string[];
  defaultRequestOptions?: RequestOptions;
  feedBaseUrl?: string;
  inventoryBaseUrl?: string;
  mediaBaseUrl?: string;
  storesBaseUrl?: string;
  graphQLBaseUrl?: string;
};
