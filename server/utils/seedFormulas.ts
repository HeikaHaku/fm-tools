import { FormulaModel } from '~~/server/models';
import formulas from '~~/server/data/formulas.json';

let hasSeeded = false;

export async function seedFormulas() {
  if (hasSeeded || (await FormulaModel.estimatedDocumentCount()) > 0) return; // Prevent multiple seeds
  hasSeeded = true;

  console.log('Seeding formulas...');

  for (const formula of formulas as Formula[]) {
    const seeded = await FormulaModel.updateOne(
      { name: formula.name },
      { $setOnInsert: formula },
      { upsert: true },
    ).exec();

    if (seeded.upsertedCount === 0 && seeded.matchedCount === 0) {
      hasSeeded = false; // Reset the flag on error
      throw new Error(`Failed to seed formula: ${formula.name}`);
    }
  }
}
