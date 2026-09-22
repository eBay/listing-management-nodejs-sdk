import { createClient, createConfig, type Client } from "@hey-api/client-fetch";
import { ListingManagementConfiguration } from "../../configuration/listingManagementConfiguration.js";
import { KiotaAuthProvider } from "../../configuration/kiotaAuthProvider.js";
import { RequestOptions } from "../../configuration/requestOptions.js";
import { TokenContext } from "../../configuration/tokenContext.js";
import { ListingManagementException } from "../../exceptions/listingManagementException.js";

function errorStatusCode(error: unknown): number | undefined {
  const pending: unknown[] = [error];
  const seen = new Set<object>();
  while (pending.length > 0) {
    const current = pending.pop();
    if (!current || typeof current !== "object" || seen.has(current)) continue;
    seen.add(current);
    const record = current as Record<string, unknown>;
    for (const key of ["status", "statusCode"]) {
      const value = record[key];
      if (typeof value === "number" && value >= 400 && value <= 599) return value;
    }
    for (const key of ["response", "cause", "error"]) {
      if (record[key]) pending.push(record[key]);
    }
  }
  return undefined;
}

// Shared plumbing for the typed REST wrappers. The wrappers delegate to the
// generated @hey-api SDK functions (which perform the HTTP); this base only
// provides what the Java REST clients also share: a per-API client bound to the
// right base URL, `mergedHeaders` composition, per-call `TokenContext` scoping,
// and translation of transport errors into `ListingManagementException`.
export abstract class GeneratedRestClient {
  protected readonly client: Client;

  // Timeout configuration (in milliseconds) matching Java SDK defaults
  private static readonly CONNECT_TIMEOUT = 10000; // 10 seconds
  private static readonly READ_TIMEOUT = 30000; // 30 seconds
  private static readonly WRITE_TIMEOUT = 30000; // 30 seconds

  constructor(
    baseUrl: string,
    private readonly auth: KiotaAuthProvider,
    private readonly config: ListingManagementConfiguration
  ) {
    // Configure client with base URL. Note: @hey-api/client-fetch uses AbortSignal
    // for timeout control per request, not a global config option. The timeout
    // is applied at the fetch level when making requests.
    this.client = createClient(
      createConfig({
        baseUrl,
      })
    );
  }

  /**
   * Get the read timeout in milliseconds.
   */
  protected getReadTimeout(): number {
    return GeneratedRestClient.READ_TIMEOUT;
  }

  /**
   * Get the write timeout in milliseconds.
   */
  protected getWriteTimeout(): number {
    return GeneratedRestClient.WRITE_TIMEOUT;
  }

  /**
   * Get the connect timeout in milliseconds.
   */
  protected getConnectTimeout(): number {
    return GeneratedRestClient.CONNECT_TIMEOUT;
  }

  // Config defaults + per-call overrides + bearer auth. The Authorization header
  // is applied last so it cannot be overridden by request options. Evaluated
  // inside `run` so the per-call token (TokenContext) is in scope.
  protected headers(requestOptions?: RequestOptions): Record<string, string> {
    const headers: Record<string, string> = {};
    const defaultOptions = this.config.defaultRequestOptions || new RequestOptions();
    for (const [k, v] of defaultOptions.getHeaders()) {
      headers[k] = v;
    }
    if (requestOptions) {
      for (const [k, v] of requestOptions.getHeaders()) {
        headers[k] = v;
      }
    }
    headers["Authorization"] = `Bearer ${this.auth.getAuthorizationToken()}`;
    return headers;
  }

  // Scopes the per-call token, unwraps `{ data }`, and maps errors.
  protected async run<T>(
    accessToken: string | undefined,
    op: () => Promise<{ data?: T }>
  ): Promise<T> {
    const exec = async (): Promise<T> => {
      try {
        const result = await op();
        return result.data as T;
      } catch (error) {
        const message =
          error instanceof Error
            ? error.message
            : typeof error === "string"
              ? error
              : JSON.stringify(error);
        const statusCode = errorStatusCode(error);
        throw new ListingManagementException(
          message,
          error instanceof Error ? error : undefined,
          statusCode
        );
      }
    };
    if (accessToken === undefined) return exec();
    return TokenContext.runWith(accessToken, exec);
  }
}
