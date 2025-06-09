import { ConfigModel } from '~~/server/models';
import config from '~~/server/data/config.json';

export async function seedConfig() {
  if ((await ConfigModel.estimatedDocumentCount()) > 0) return; // Prevent multiple seeds

  console.log('Seeding config...');

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const settings: ConfigSetting<any>[] = Object.values(config);

  for (const setting of settings) {
    const seeded = await ConfigModel.updateOne(
      { name: setting.name },
      { $setOnInsert: setting },
      { upsert: true },
    ).exec();

    if (seeded.upsertedCount === 0 && seeded.matchedCount === 0)
      throw new Error(`Failed to seed config setting: ${setting.name}`);
  }
}

export async function getDefaultCurrencies() {
  const currencies = runtimeTypes.Currency.map(
    (c) => `default${c}`,
  ) as (keyof typeof config)[];

  const configCurrencies = await ConfigModel.find({ name: { $in: currencies } })
    .lean<ConfigSetting<number>[]>()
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
