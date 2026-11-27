/**
 * Returns `data` from an Apollo query/mutation result.
 *
 * Apollo Client 4 types `data` as possibly undefined. With the client-wide
 * `errorPolicy: "none"` (app.config.ts) a result that reaches `next` always
 * has data, because failures reject instead. If that invariant is ever broken
 * this throws a clear error rather than letting `undefined` propagate.
 */
export function requireData<T>(result: { data?: T }): T {
  if (result.data === undefined) {
    throw new Error("GraphQL response contained no data");
  }
  return result.data;
}
