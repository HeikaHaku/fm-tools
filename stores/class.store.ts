export const useClassStore = defineStore('class', () => {
  const fetchAll = async () =>
    await useFetch<CharacterClass[]>('/api/character/class', {
      method: 'GET',
      lazy: true,
    });

  const fetchOne = async (id: NonNullable<CharacterClass['_id']>) =>
    await useFetch<CharacterClass>(`/api/character/class/${id}`, {
      method: 'GET',
      lazy: true,
    });

  const addClass = async (characterClass: CharacterClass) =>
    await useFetch('/api/character/class', {
      method: 'POST',
      body: characterClass,
    });

  const update = async (
    id: NonNullable<CharacterClass['_id']>,
    characterClass: Partial<CharacterClass>,
  ) =>
    await useFetch(`/api/character/class/${id}`, {
      method: 'POST',
      body: characterClass,
    });

  const deleteClass = async (id: NonNullable<CharacterClass['_id']>) =>
    await useFetch(`/api/character/class/${id}`, {
      method: 'DELETE',
    });

  const addSubclass = async (
    id: NonNullable<CharacterClass['_id']>,
    subclass: CharacterSubclass,
  ) =>
    await useFetch(`/api/character/class/${id}/subclass`, {
      method: 'POST',
      body: subclass,
    });

  const updateSubclass = async (
    id: NonNullable<CharacterClass['_id']>,
    subclass: Partial<CharacterSubclass>,
  ) =>
    await useFetch(`/api/character/class/${id}/subclass`, {
      method: 'POST',
      body: subclass,
    });

  const deleteSubclass = async (
    id: NonNullable<CharacterClass['_id']>,
    subclass: NonNullable<CharacterSubclass['_id']>,
  ) =>
    await useFetch(`/api/character/class/${id}/subclass/${subclass}`, {
      method: 'DELETE',
    });

  return {
    fetchAll,
    fetchOne,
    addClass,
    update,
    deleteClass,
    addSubclass,
    updateSubclass,
    deleteSubclass,
  };
});
