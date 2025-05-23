import Users from '~~/server/models/user';

let hasSeeded = false;

export async function seedUsers() {
  if (hasSeeded || (await Users.estimatedDocumentCount()) > 0) return; // Prevent multiple seeds
  hasSeeded = true;

  console.log('Seeding users...');

  const rawSeed = process.env.SEED_USERS || '';

  const users = rawSeed
    .split(',')
    .map((entry, index) => {
      const [username, email] = entry.split(':');
      return username && email
        ? ({
            name: username.trim(),
            email: email.trim(),
            currencies: {
              Bits: 3e18,
              Digitokens: 3e18,
            },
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

    if (seeded.upsertedCount === 0 && seeded.matchedCount === 0) {
      hasSeeded = false; // Reset the flag on error
      throw new Error(`Failed to seed user: ${user.name}`);
    }
  }
}
