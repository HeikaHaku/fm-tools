export const useAdminStore = defineStore('admin', () => {
  const fetchAudits = async (search?: string, page?: number, limit?: number) =>
    await useFetch('/api/admin/audits', {
      method: 'GET',
      lazy: true,
      query: { search, page, limit },
    });

  return { fetchAudits };
});
