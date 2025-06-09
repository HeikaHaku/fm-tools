export const useCustomDigimonStore = defineStore('custom-digimon', () => {
  const fetchAll = async ({
    search,
    user,
    page,
    limit,
  }: {
    search?: string;
    user?: string;
    page?: number;
    limit?: number;
  }) =>
    await useFetch<PaginatedResult<CustomDigimon>>(
      '/api/character/custom-digimon',
      {
        method: 'GET',
        query: { search, user, page, limit },
        cache: 'no-cache',
        immediate: false,
      },
    );

  const fetchOne = async (id: string) =>
    await useFetch<CustomDigimon>(`/api/character/custom-digimon/${id}`, {
      method: 'GET',
    });

  const create = async (customDigimon: Partial<CustomDigimon>) =>
    await useFetch('/api/character/custom-digimon', {
      method: 'POST',
      body: customDigimon,
    });

  const update = async ({
    id,
    customDigimon,
    user,
  }: {
    id: string;
    customDigimon: Partial<CustomDigimon>;
    user?: string;
  }) =>
    await useFetch(`/api/character/custom-digimon/${id}`, {
      method: 'POST',
      body: customDigimon,
      query: { user },
    });

  const deleteCustomDigimon = async (id: string) =>
    await useFetch(`/api/character/custom-digimon/${id}`, {
      method: 'DELETE',
    });

  return {
    fetchAll,
    fetchOne,
    create,
    update,
    deleteCustomDigimon,
  };
});
