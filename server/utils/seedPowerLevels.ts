import { PowerLevelModel } from '~~/server/models';
import powerLevels from '~~/server/data/power-levels.json';

export async function seedPowerLevels() {
  if ((await PowerLevelModel.estimatedDocumentCount()) > 0) return; // Prevent multiple seeds

  console.log('Seeding power levels...');

  for (const pl of powerLevels as PowerLevel[]) {
    const seeded = await PowerLevelModel.updateOne(
      { name: pl.name },
      { $setOnInsert: pl },
      { upsert: true },
    ).exec();

    if (seeded.upsertedCount === 0 && seeded.matchedCount === 0)
      throw new Error(`Failed to seed power level: ${pl.name}`);
  }
}
