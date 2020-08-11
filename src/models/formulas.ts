// Formula for calculating CP of DNA/DigiXros forms: CP of new form = (Digimon 1 CP + Digimon 2 CP +... Digimon N CP) * 1.5
// Total EP cost of new form = 2 * CP of new form

import { PowerLevels } from './powerlevels';

export function FormCP(...digimon: PowerLevels[]): number;

export function FormCP(...digimon: number[]): number;

// eslint-disable-next-line
export function FormCP(...digimon: any[]): number {
  let sum = 0;
  for (const i of digimon) sum += i as number;
  return sum * 1.5;
}

export function EPCost(CP: number): number {
  return 2 * CP;
}
