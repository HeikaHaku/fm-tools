export const useStatsStore = defineStore('stats', () => {
  const popularItems = async (page?: number, limit?: number) =>
    await useFetch<PaginatedResult<InventoryStat>>('/api/stats/item', {
      method: 'GET',
      immediate: false,
      query: { page, limit },
    });

  const wealthiest = async (
    currency?: Currency,
    page?: number,
    limit?: number,
  ) =>
    await useFetch<PaginatedResult<WealthStat>>('/api/stats/wealth', {
      method: 'GET',
      immediate: false,
      query: { currency, page, limit },
    });

  const userList = async ({
    page,
    limit,
    staff,
  }: {
    page?: number;
    limit?: number;
    staff?: boolean;
  }) =>
    await useFetch<PaginatedResult<UserStat>>('/api/stats/users', {
      method: 'GET',
      immediate: false,
      query: { page, limit, staff },
    });

  return {
    popularItems,
    wealthiest,
    userList,
    // Add any other stats-related methods here
  };
});
