export function createSearchController(fetcher) {
  const state = { latestQuery: null, latestResults: [] };
  async function search(query) {
    state.latestQuery = query;
    const results = await fetcher(query);
    state.latestResults = results;
    return results;
  }
  return { search, state };
}
