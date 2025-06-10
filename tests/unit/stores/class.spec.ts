import { setActivePinia, createPinia } from 'pinia';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { mockNuxtImport } from '@nuxt/test-utils/runtime';

const { mockedUseFetch } = vi.hoisted(() => {
  return {
    mockedUseFetch: vi.fn().mockResolvedValue({ data: { value: null } }),
  };
});

mockNuxtImport('useFetch', () => mockedUseFetch);

describe('class store', () => {
  let store: ReturnType<typeof useClassStore>;

  beforeEach(() => {
    setActivePinia(createPinia());
    store = useClassStore();
    mockedUseFetch.mockClear();
  });

  it('fetches all classes', async () => {
    await store.fetchAll();
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe('/api/character/class');
    expect(options).toEqual({
      method: 'GET',
      lazy: true,
    });
  });

  it('fetches a specific class', async () => {
    const classId = 'mock';
    await store.fetchOne(classId);
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe(`/api/character/class/${classId}`);
    expect(options).toEqual({
      method: 'GET',
      lazy: true,
    });
  });

  it('adds a new class', async () => {
    const newClass = {
      name: 'New Class',
      description: 'Test Description',
    } as CharacterClass;
    await store.addClass(newClass);
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe('/api/character/class');
    expect(options).toEqual({
      method: 'POST',
      body: newClass,
    });
  });

  it('updates an existing class', async () => {
    const classId = 'mock';
    const updatedClass = { name: 'Updated Class' } as CharacterClass;
    await store.update(classId, updatedClass);
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe(`/api/character/class/${classId}`);
    expect(options).toEqual({
      method: 'POST',
      body: updatedClass,
    });
  });

  it('deletes a class', async () => {
    const classId = 'mock';
    await store.deleteClass(classId);
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe(`/api/character/class/${classId}`);
    expect(options).toEqual({
      method: 'DELETE',
    });
  });

  it('adds a subclass to a class', async () => {
    const classId = 'mock';
    const newSubclass = {
      name: 'New Subclass',
      description: 'Test Description',
    } as CharacterSubclass;
    await store.addSubclass(classId, newSubclass);
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe(`/api/character/class/${classId}/subclass`);
    expect(options).toEqual({
      method: 'POST',
      body: newSubclass,
    });
  });

  it('updates a subclass of a class', async () => {
    const classId = 'mock';
    const updatedSubclass = { name: 'Updated Subclass' } as CharacterSubclass;
    await store.updateSubclass(classId, updatedSubclass);
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe(`/api/character/class/${classId}/subclass`);
    expect(options).toEqual({
      method: 'POST',
      body: updatedSubclass,
    });
  });

  it('deletes a subclass from a class', async () => {
    const classId = 'mock';
    const subclassId = 'subclassMock';
    await store.deleteSubclass(classId, subclassId);
    expect(mockedUseFetch).toHaveBeenCalled();
    const call = mockedUseFetch.mock.calls[0];
    expect(call).toBeDefined();
    const [url, options] = call!;
    expect(url).toBe(`/api/character/class/${classId}/subclass/${subclassId}`);
    expect(options).toEqual({
      method: 'DELETE',
    });
  });
});
