import { PowerLevelModel } from '~~/server/models';

let hasSeeded = false;

export async function seedPowerLevels() {
  if (hasSeeded || (await PowerLevelModel.estimatedDocumentCount()) > 0) return; // Prevent multiple seeds
  hasSeeded = true;

  console.log('Seeding power levels...');

  const powerLevels: PowerLevel[] = [
    { name: 'Child', value: 10, localized: 'Rookie' },
    { name: 'Adult', value: 30, localized: 'Champion' },
    { name: 'Perfect', value: 90, localized: 'Ultimate' },
    { name: 'Ultimate', value: 270, localized: 'Mega' },
    { name: 'Super Ultimate', value: 810, localized: 'Ultra' },
  ];

  for (const pl of powerLevels) {
    const seeded = await PowerLevelModel.updateOne(
      { name: pl.name },
      { $setOnInsert: pl },
      { upsert: true },
    ).exec();

    if (seeded.upsertedCount === 0 && seeded.matchedCount === 0) {
      hasSeeded = false; // Reset the flag on error
      throw new Error(`Failed to seed power level: ${pl.name}`);
    }
  }
}
