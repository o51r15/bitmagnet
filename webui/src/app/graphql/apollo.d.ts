// Declares the client-wide Apollo defaults set in app.config.ts so TypeScript
// types results to match. With errorPolicy "none" a resolved query/mutation
// always carries complete data (failures reject instead), so `data` is TData.
// Keep these in sync with `defaultOptions` in app.config.ts.
import "@apollo/client";

declare module "@apollo/client" {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace ApolloClient {
    // eslint-disable-next-line @typescript-eslint/no-namespace
    namespace DeclareDefaultOptions {
      interface WatchQuery {
        errorPolicy: "none";
      }
      interface Query {
        errorPolicy: "none";
      }
      interface Mutate {
        errorPolicy: "none";
      }
    }
  }
}
