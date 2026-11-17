# ChangeLog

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
