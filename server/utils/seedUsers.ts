import Users from '~~/server/models/user';

export async function seedUsers() {
  if ((await Users.estimatedDocumentCount()) > 0) return; // Prevent multiple seeds

  console.log('Seeding users...');

  const rawSeed = process.env.SEED_USERS || '';

  const defaultCurrencies = await getDefaultCurrencies();

  const currencies = {
    ...(Object.fromEntries(
      runtimeTypes.Currency.map((c) => [c, defaultCurrencies[`default${c}`]]),
    ) as { [key in Currency]: number }),
  };

  const users = rawSeed
    .split(',')
    .map((entry, index) => {
      const [username, email] = entry.split(':');
      return username && email
        ? ({
            name: username.trim(),
            email: email.trim(),
            characters: [],
            currencies,
            ...(index === 0 ? { role: 'Root' } : {}),
          } as Partial<User>)
        : null;
    })
    .filter(Boolean) as Partial<User>[];

  for (const user of users) {
    const seeded = await Users.updateOne(
      { name: user.name },
      { $setOnInsert: user },
      { upsert: true },
    ).exec();

    if (seeded.upsertedCount === 0 && seeded.matchedCount === 0)
      throw new Error(`Failed to seed user: ${user.name}`);
  }
}
