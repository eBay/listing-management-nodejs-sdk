import { ListingManagementException } from "./listingManagementException.js";

// Thrown when a GraphQL request returns errors.
// Mirrors com.ebay.listingmanagement.exceptions.GraphQLException
export class GraphQLException extends ListingManagementException {
  public readonly errors: string[];

  constructor(errors: string[]) {
    super("GraphQL errors: " + errors.join(", "));
    this.name = "GraphQLException";
    this.errors = errors;
    Object.setPrototypeOf(this, GraphQLException.prototype);
  }
}
