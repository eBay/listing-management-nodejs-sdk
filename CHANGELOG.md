# ChangeLog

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
