import { ListingManagementConfiguration } from "../../configuration/listingManagementConfiguration.js";
import { RequestOptions } from "../../configuration/requestOptions.js";
import { TokenContext } from "../../configuration/tokenContext.js";
import { GraphQLException } from "../../exceptions/graphQLException.js";
import { ListingManagementException } from "../../exceptions/listingManagementException.js";

// Executes arbitrary GraphQL queries and returns raw JSON.
// Escape hatch — no compile-time typing. Mirrors com.ebay.listingmanagement.clients.graphql.DynamicGraphQLClient
export class DynamicGraphQLClient {
  constructor(private readonly config: ListingManagementConfiguration) {}

  async execute(
    query: string,
    variables?: Record<string, unknown>,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<unknown> {
    const token = accessToken ?? TokenContext.get() ?? this.config.accessToken;
    if (!token) {
      throw new ListingManagementException(
        "No access token. Pass accessToken or set ListingManagementConfiguration.accessToken."
      );
    }

    const headers: Record<string, string> = {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      Accept: "application/json",
    };
    const defaultOptions = this.config.defaultRequestOptions || new RequestOptions();
    for (const [k, v] of defaultOptions.getHeaders()) {
      headers[k] = v;
    }
    if (requestOptions) {
      for (const [k, v] of requestOptions.getHeaders()) {
        headers[k] = v;
      }
    }

    const body = JSON.stringify(variables !== undefined ? { query, variables } : { query });

    const graphqlUrl = this.config.graphQLBaseUrl || "https://api.ebay.com/graphql";
    const resp = await fetch(graphqlUrl, {
      method: "POST",
      headers,
      body,
    });

    if (!resp.ok) {
      throw new GraphQLException([`HTTP ${resp.status}: ${resp.statusText}`]);
    }

    const json = (await resp.json()) as { data?: unknown; errors?: Array<{ message: string }> };
    if (json.errors && json.errors.length > 0) {
      throw new GraphQLException(json.errors.map((e) => e.message));
    }
    return json.data;
  }
}
