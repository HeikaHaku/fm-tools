export const useAdminStore = defineStore('admin', () => {
  const fetchAudits = async (search?: string, page?: number, limit?: number) =>
    await useFetch<PaginatedResult<Audit>>('/api/admin/audits', {
      method: 'GET',
      lazy: true,
      query: { search, page, limit },
      transform: (response) => ({
        ...response,
        items: response.items?.map((audit) => ({
          ...audit,
          created: new Date(audit.created!),
        })),
      }),
    });

  return { fetchAudits };
});
