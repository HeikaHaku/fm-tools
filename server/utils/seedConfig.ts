import { ConfigModel } from '~~/server/models';
import config from '~~/server/data/config.json' assert { type: 'json' };

let hasSeeded = false;

export async function seedConfig() {
  if (hasSeeded || (await ConfigModel.estimatedDocumentCount()) > 0) return; // Prevent multiple seeds
  hasSeeded = true;

  console.log('Seeding config...');

  const settings: ConfigSetting[] = Object.values(config);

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

export async function getDefaultCurrencies() {
  const currencies = runtimeTypes.Currency.map(
    (c) => `default${c}`,
  ) as (keyof typeof config)[];

  const configCurrencies = await ConfigModel.find({ name: { $in: currencies } })
    .lean<ConfigSetting[]>()
    .exec();

  const dbValues = Object.fromEntries(
    configCurrencies.map((c) => [c.name, c.value]),
  );

  return Object.fromEntries(
    currencies.map((key) => [
      key,
      dbValues[key] ??
        (typeof config[key].value === 'number' ? config[key].value : 0),
    ]),
  );
}
