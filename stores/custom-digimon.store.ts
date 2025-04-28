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
    useFetch('/api/character/custom-digimon', {
      method: 'GET',
      query: { search, user, page, limit },
    });

  const fetchOne = async (id: string) =>
    useFetch(`/api/character/custom-digimon/${id}`, {
      method: 'GET',
    });

  const create = async (customDigimon: Partial<CustomDigimon>) =>
    useFetch('/api/character/custom-digimon', {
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
    useFetch(`/api/character/custom-digimon/${id}`, {
      method: 'POST',
      body: customDigimon,
      query: { user },
    });

  const deleteCustomDigimon = async (id: string) =>
    useFetch(`/api/character/custom-digimon/${id}`, {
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
