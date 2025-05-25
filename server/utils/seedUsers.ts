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
            characters: [
              {
                name: { first: 'Haku', last: 'Heika' },
                gender: 'Male',
                classes: [
                  { class: 'Tamer', subclass: 'Soul Tamer' },
                  { class: 'Hunter', subclass: 'Soul Artist' },
                ],
                personality: 'Blah',
                history: 'Blah',
                appearance: 'Blah',
                type: 'Human',
                age: 22,
                partners: [
                  {
                    name: { first: 'Hei' },
                    gender: 'Male',
                    classes: [{ class: 'Partner Digimon' }],
                    line: {
                      'Fresh/Baby I': ['Botamon'],
                      'In-Training/Baby II': ['Koromon'],
                      'Rookie/Child': ['Agumon'],
                      'Champion/Adult': ['Greymon'],
                      'Ultimate/Perfect': ['MetalGreymon'],
                      'Mega/Ultimate': ['WarGreymon'],
                      'Ultra/Super Ultimate': ['Omnimon'],
                      Armor: [],
                    },
                    personality: 'Blah',
                    history: 'Blah',
                    appearance: 'Blah',
                    type: 'Digimon',
                    currentForm: 'Agumon',
                    mainForm: 'Agumon',
                    defining: 'Scar',
                  },
                  {
                    name: { first: 'Bai' },
                    gender: 'Male',
                    classes: [{ class: 'Partner Digimon' }],
                    line: {
                      'Fresh/Baby I': ['Punimon'],
                      'In-Training/Baby II': ['Tsunomon'],
                      'Rookie/Child': ['Gabumon'],
                      'Champion/Adult': ['Garurumon'],
                      'Ultimate/Perfect': ['WereGarurumon'],
                      'Mega/Ultimate': ['MetalGarurumon'],
                      'Ultra/Super Ultimate': ['Omnimon'],
                      Armor: [],
                    },
                    personality: 'Blah',
                    history: 'Blah',
                    appearance: 'Blah',
                    type: 'Digimon',
                    currentForm: 'Gabumon',
                    mainForm: 'Gabumon',
                    defining: 'Scar',
                  },
                ],
                ep: 4500,
                inventory: [],
                veteran: { value: false },
                coupons: [],
                credits: [],
              },
              {
                name: { first: 'Eos', last: 'Hawke' },
                gender: 'Female',
                classes: [
                  { class: 'Summoner', subclass: 'Xros Summoner' },
                  { class: 'Tamer', subclass: 'Power Tamer' },
                ],
                personality: 'Blah',
                history: 'Blah',
                appearance: 'Blah',
                type: 'Human',
                age: 18,
                partners: [
                  {
                    name: { first: 'Shiro' },
                    gender: 'Female',
                    classes: [{ class: 'Partner Digimon' }],
                    line: {
                      'Fresh/Baby I': ['YukimiBotamon'],
                      'In-Training/Baby II': ['Nyaromon'],
                      'Rookie/Child': ['Salamon'],
                      'Champion/Adult': ['BlackGatomon'],
                      'Ultimate/Perfect': ['LadyDevimon'],
                      'Mega/Ultimate': ['Lilithmon'],
                      'Ultra/Super Ultimate': [],
                      Armor: [],
                    },
                    personality: 'Blah',
                    history: 'Blah',
                    appearance: 'Blah',
                    type: 'Digimon',
                    currentForm: 'BlackGatomon',
                    mainForm: 'BlackGatomon',
                    defining: 'Scar',
                  },
                  {
                    name: { first: 'Kuro' },
                    gender: 'Female',
                    classes: [{ class: 'Partner Digimon' }],
                    line: {
                      'Fresh/Baby I': ['YukimiBotamon'],
                      'In-Training/Baby II': ['Nyaromon'],
                      'Rookie/Child': ['Salamon'],
                      'Champion/Adult': ['Gatomon'],
                      'Ultimate/Perfect': ['Angewomon'],
                      'Mega/Ultimate': ['Ophanimon'],
                      'Ultra/Super Ultimate': [],
                      Armor: [],
                    },
                    personality: 'Blah',
                    history: 'Blah',
                    appearance: 'Blah',
                    type: 'Digimon',
                    currentForm: 'Gatomon',
                    mainForm: 'Gatomon',
                    defining: 'Scar',
                  },
                ],
                ep: 3000,
                inventory: [],
                veteran: { value: false },
                coupons: [],
                credits: [],
              },
            ],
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
