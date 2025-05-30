export const useStatsStore = defineStore('stats', () => {
  const popularItems = async (page?: number, limit?: number) =>
    await useFetch('/api/stats/item', {
      method: 'GET',
      query: { page, limit },
    });

  const wealthiest = async (
    currency?: Currency,
    page?: number,
    limit?: number,
  ) =>
    await useFetch('/api/stats/wealth', {
      method: 'GET',
      query: { currency, page, limit },
    });

  return {
    popularItems,
    wealthiest,
  };
});
