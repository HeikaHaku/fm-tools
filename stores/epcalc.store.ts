export const useEPCalcStore = defineStore('epcalc', () => {
  const fetchAllPowerLevels = async () =>
    await useFetch<PowerLevel[]>('/api/epcalc/power-levels', {
      method: 'GET',
    });

  const fetchPowerLevel = async (powerLevel: string, localized: boolean) =>
    await useFetch<PowerLevel>(`/api/epcalc/power-levels/${powerLevel}`, {
      method: 'GET',
      query: { localized },
    });

  const addPowerLevel = async (powerLevel: PowerLevel) =>
    await useFetch('/api/epcalc/power-levels', {
      method: 'POST',
      body: powerLevel,
    });

  const updatePowerLevel = async (
    powerLevel: Partial<PowerLevel>,
    localized: boolean,
  ) =>
    await useFetch(`/api/epcalc/power-levels/${powerLevel._id}`, {
      method: 'POST',
      body: powerLevel,
      query: { localized },
    });

  const deletePowerLevel = async (powerLevel: PowerLevel, localized: boolean) =>
    await useFetch(`/api/epcalc/power-levels/${powerLevel._id}`, {
      method: 'DELETE',
      query: { localized },
    });

  const fetchAllFormulas = async () =>
    await useFetch<Formula[]>('/api/epcalc/formulas', { method: 'GET' });

  const fetchFormula = async (formula: string) =>
    await useFetch<Formula>(`/api/epcalc/formulas/${formula}`, {
      method: 'GET',
    });

  const addFormula = async (formula: Formula) =>
    await useFetch('/api/epcalc/formulas', {
      method: 'POST',
      body: formula,
    });

  const updateFormula = async (formula: Formula) =>
    await useFetch(`/api/epcalc/formulas/${formula._id}`, {
      method: 'POST',
      body: formula,
    });

  const deleteFormula = async (formula: NonNullable<Formula['_id']>) =>
    await useFetch(`/api/epcalc/formulas/${formula}`, {
      method: 'DELETE',
    });

  const calculate = async (formula: string, data: unknown[]) =>
    await useFetch<number>(`/api/epcalc/formulas/${formula}/calculate`, {
      method: 'POST',
      body: data,
      cache: 'no-cache',
    });

  return {
    fetchAllPowerLevels,
    fetchPowerLevel,
    addPowerLevel,
    updatePowerLevel,
    deletePowerLevel,
    fetchAllFormulas,
    fetchFormula,
    addFormula,
    updateFormula,
    deleteFormula,
    calculate,
  };
});
