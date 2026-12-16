# ChangeLog

## 0.5.0 (12/16/2026)

### Breaking changes

- GraphQL types no longer use `unknown` for custom scalars. `Decimal` fields, such as prices, costs and tax percentages, are now `string`, and so are `Duration`, `Epid`, `HttpOrHttpsUrl`, `HttpsUrl`, `IdempotencyKey`, `Invoicee` and `Time` fields. Code that passed a number where the API expects a `Decimal` no longer type-checks: pass a string such as `"25.00"`.

## 0.4.1 (12/14/2026)

### Fixed

- REST errors keep their HTTP status. `ListingManagementException.statusCode` is now set for every HTTP error response, and the message reads `HTTP <status>: <eBay error message>` instead of `Unknown error`.
- Multipart uploads (`feed.uploadFile`, `media.createImageFromFile`, `media.uploadDocument`, `media.uploadPostOrderDocument`) send `multipart/form-data` with its boundary instead of `application/json`.

### Added

- `ListingManagementException.responseBody` holds the decoded error response body, including eBay's `errors` array.

### Changed

- Regenerated from the latest SDK definitions.

## 0.4.0 (11/26/2026)

### Breaking changes

- The following operations were removed from `MediaClient`:
  - `createImageFromFile`
- The following operations changed signature on `MediaClient`:
| Operation | Previous signature | New signature |
| --- | --- | --- |
| `uploadVideo` | `uploadVideo(NonNullable<UploadVideoData["path"]>["video_id"] videoId, NonNullable<UploadVideoData["headers"]>["Content-Type"] contentType, NonNullable<UploadVideoData["headers"]>["Content-Length"] contentLength, NonNullable<UploadVideoData["headers"]>["Content-Range"] contentRange, string accessToken, RequestOptions requestOptions)` | `uploadVideo(NonNullable<UploadVideoData["path"]>["video_id"] videoId, UploadVideoData["body"] body, NonNullable<UploadVideoData["headers"]>["Content-Length"] contentLength, NonNullable<UploadVideoData["headers"]>["Content-Range"] contentRange, string accessToken, RequestOptions requestOptions)` |

### Security

- REST and GraphQL clients check their URL before attaching the access token, also when you construct them directly instead of through `ListingManagementClient`. REST clients re-check the current `allowedHosts` on every request.

### Added

- Local mock servers: a base URL may use plain `http` when its host is a loopback host (`127.0.0.1`, `::1` or `localhost`) that you also pass in `allowedHosts`, for example `allowedHosts: ["127.0.0.1"]`. Every other host still requires `https`. The new frozen `LOOPBACK_HOSTS` export lists the loopback hosts.

### Changed

- Updated the `media` OpenAPI document to the latest definitions.
- Updated the GraphQL schema to the latest definitions.
- Hosts are compared lowercased and without IPv6 brackets, so `[::1]` and `::1` match.
- Rejected URLs now throw `URL must use https, or http on a loopback host: <url>` or `Host <host> is not trusted; add it to allowedHosts to send the access token there: <url>`, instead of `Invalid host: ...`.
- `GeneratedRestClient` takes an optional fourth `baseUrl` argument. When set, each request re-checks it.

## 0.3.0 (11/10/2026)

- **Security:** upgraded the generated REST clients to `@hey-api/openapi-ts` 0.99.0, which fixes [GHSA-hhx9-57xq-r5rw](https://osv.dev/vulnerability/GHSA-hhx9-57xq-r5rw) (CVE-2026-48819, prototype pollution in `buildClientParams`). The SDK no longer depends on the deprecated `@hey-api/client-fetch` package, which carried the affected code and has no fixed release. Each API now ships its own generated fetch client. The SDK never called the affected function, but dependency scanners flagged the package.
- **Breaking:** `GeneratedRestClient` is now generic, and its constructor takes the generated hey-api client instead of a base URL. This only affects code that subclasses it.

## 0.2.0 (09/22/2026)

- The following clients were added:
  - `FeedClient`
  - `InventoryClient`
  - `MediaClient`
  - `StoresClient`
- The following operations were added to `ListingGraphQLClient`:
  - `bulkUpdateInventory`
  - `createListing`
  - `createSecondChanceListing`
  - `endListing`
  - `listingPreviewsCreationTaskById`
  - `relistListing`
  - `sellerListings`
  - `sellerListingSearch`
  - `startListingPreviewsCreation`
  - `updateListing`
  - `userSavedSearches`
  - `videosByIds`
- The following members were added to `ListingManagementClient`:
  - `feed`
  - `graphql`
  - `inventory`
  - `ListingManagementClient(ListingManagementConfiguration | undefined)`
  - `media`
  - `stores`
