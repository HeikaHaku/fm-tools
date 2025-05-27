import { FormulaModel } from '~~/server/models';
import formulas from '~~/server/data/formulas.json';

export async function seedFormulas() {
  if ((await FormulaModel.estimatedDocumentCount()) > 0) return; // Prevent multiple seeds

  console.log('Seeding formulas...');

  for (const formula of formulas as Formula[]) {
    const seeded = await FormulaModel.updateOne(
      { name: formula.name },
      { $setOnInsert: formula },
      { upsert: true },
    ).exec();

    if (seeded.upsertedCount === 0 && seeded.matchedCount === 0)
      throw new Error(`Failed to seed formula: ${formula.name}`);
  }
}
