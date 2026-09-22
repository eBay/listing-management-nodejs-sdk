// Base exception for Listing Management SDK errors.
// Mirrors com.ebay.listingmanagement.exceptions.ListingManagementException
export class ListingManagementException extends Error {
  public readonly cause?: Error;
  public readonly statusCode?: number;

  constructor(message: string, cause?: Error, statusCode?: number) {
    super(message);
    this.name = "ListingManagementException";
    this.cause = cause;
    this.statusCode = statusCode;
    Object.setPrototypeOf(this, ListingManagementException.prototype);
  }
}
