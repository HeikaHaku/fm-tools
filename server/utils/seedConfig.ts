import { ConfigModel } from '~~/server/models';

let hasSeeded = false;

export async function seedConfig() {
  if (hasSeeded || (await ConfigModel.estimatedDocumentCount()) > 0) return; // Prevent multiple seeds
  hasSeeded = true;

  console.log('Seeding config...');

  const settings: ConfigSetting[] = [
    {
      name: 'discountMode',
      display: 'Discount Mode',
      value: 'Multiply',
      description: 'Whether discounts are added or multiplied',
    },
    {
      name: 'sellValue',
      display: 'Sellback Percentage',
      value: '100',
      description:
        'Percentage of the adjusted price that is returned when selling an item',
    },
    // Add more here
  ];

  for (const setting of settings) {
    const seeded = await ConfigModel.updateOne(
      { name: setting.name },
      { $setOnInsert: setting },
      { upsert: true },
    ).exec();

    if (seeded.upsertedCount === 0 && seeded.matchedCount === 0) {
      hasSeeded = false; // Reset the flag on error
      throw new Error(`Failed to seed config setting: ${setting.name}`);
    }
  }
}
