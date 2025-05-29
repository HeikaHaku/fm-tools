export const useConfigStore = defineStore('config', () => {
  const fetchAll = async () =>
    await useFetch<ConfigSetting[]>('/api/config', {
      method: 'GET',
      lazy: true,
    });

  const fetchOne = async (id: NonNullable<ConfigSetting['_id']>) =>
    await useFetch<ConfigSetting>(`/api/config/${id}`, {
      method: 'GET',
      lazy: true,
    });

  const update = async (
    id: NonNullable<ConfigSetting['_id']>,
    characterClass: ConfigSetting,
  ) =>
    await useFetch(`/api/config/${id}`, {
      method: 'POST',
      body: characterClass,
    });

  return { fetchAll, fetchOne, update };
});
