type ContextProvider = {
  runWith<T>(accessToken: string, op: () => Promise<T> | T): Promise<T>;
  get(): string | undefined;
};

class FallbackContextProvider implements ContextProvider {
  private readonly stack: string[] = [];

  async runWith<T>(accessToken: string, op: () => Promise<T> | T): Promise<T> {
    this.stack.push(accessToken);
    try {
      return await op();
    } finally {
      this.stack.pop();
    }
  }

  get(): string | undefined {
    return this.stack.length > 0 ? this.stack[this.stack.length - 1] : undefined;
  }
}

function isNodeRuntime(): boolean {
  return typeof process !== "undefined" && !!process.versions?.node;
}

async function createNodeProvider(): Promise<ContextProvider | undefined> {
  if (!isNodeRuntime()) return undefined;
  try {
    const asyncHooksModuleName = "node:" + "async_hooks";
    const mod = await import(asyncHooksModuleName);
    const store = new mod.AsyncLocalStorage();
    return {
      runWith<T>(accessToken: string, op: () => Promise<T> | T): Promise<T> {
        return store.run(accessToken, async () => op());
      },
      get(): string | undefined {
        return store.getStore() as string | undefined;
      },
    };
  } catch {
    return undefined;
  }
}

// Ambient per-call token carrier. Uses AsyncLocalStorage on Node, with a
// runtime fallback for non-Node environments.
// Mirrors com.ebay.listingmanagement.configuration.TokenContext
export class TokenContext {
  private static readonly fallbackProvider: ContextProvider = new FallbackContextProvider();
  private static provider: ContextProvider | undefined;
  private static providerInitPromise: Promise<ContextProvider> | undefined;

  private constructor() {}

  private static async resolveProvider(): Promise<ContextProvider> {
    if (TokenContext.provider) return TokenContext.provider;
    if (!TokenContext.providerInitPromise) {
      TokenContext.providerInitPromise = (async () => {
        const nodeProvider = await createNodeProvider();
        const selected = nodeProvider ?? TokenContext.fallbackProvider;
        TokenContext.provider = selected;
        return selected;
      })();
    }
    return TokenContext.providerInitPromise;
  }

  // Sets the token for the duration of the callback, restoring the previous value after.
  static async runWith<T>(accessToken: string, op: () => Promise<T> | T): Promise<T> {
    const provider = await TokenContext.resolveProvider();
    return provider.runWith(accessToken, op);
  }

  static get(): string | undefined {
    const provider = TokenContext.provider ?? TokenContext.fallbackProvider;
    return provider.get();
  }
}
