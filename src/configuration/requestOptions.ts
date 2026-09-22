// Per-call request options for custom headers.
// Headers set here override DefaultRequestOptions from ListingManagementConfiguration.
// Mirrors com.ebay.listingmanagement.configuration.RequestOptions
export class RequestOptions {
  private readonly _headers: Map<string, string> = new Map();

  getHeaders(): Map<string, string> {
    return this._headers;
  }

  addHeader(name: string, value: string): void {
    this._headers.set(name, value);
  }

  removeHeader(name: string): void {
    this._headers.delete(name);
  }

  clearHeaders(): void {
    this._headers.clear();
  }
}
