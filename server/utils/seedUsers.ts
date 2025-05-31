import Users from '~~/server/models/user';

export async function seedUsers() {
  if ((await Users.estimatedDocumentCount()) > 0) return; // Prevent multiple seeds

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
              Bits: 3e15,
              Digitokens: 3e15,
            },
            avatar:
              'https://cdn.discordapp.com/avatars/113040263206715392/b5fe4a50a36606d9947939627ecdc52a.webp',
            characters:
              // Dummy Data for testing
              process.env.NODE_ENV !== 'production'
                ? [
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
                      inventory: [
                        {
                          name: 'Home Server Capacity Upgrade',
                          description:
                            'Increases the capacity for Home Server rooms by 1. The owner is then free to customize this new room however they like.',
                          price: {
                            base: 1500,
                            adjusted: [
                              { price: 1500, quantity: 3 },
                              { price: 1000, quantity: 4 },
                              { price: 1200, quantity: 5 },
                              { price: 800, quantity: 6 },
                              { price: 600, quantity: 7 },
                              { price: 500, quantity: 8 },
                            ],
                            currency: 'Bits',
                          },
                          type: 'Misc',
                          limit: 0,
                          veteran: false,
                          image:
                            'https://cdn.discordapp.com/avatars/113040263206715392/b5fe4a50a36606d9947939627ecdc52a.webp',
                        },
                        {
                          name: 'Angemon DigiMemory',
                          description:
                            'Summons an Angemon to your aid. Angemon lasts three turns including the one summoned, after which the Digimon disappears. This item is reusable, although it can only be used once per topic per copy of this item. Can only be used by somebody of the [Composer] subclass.',
                          price: {
                            base: 1000,
                            adjusted: [{ price: 1000, quantity: 2 }],
                            currency: 'Bits',
                          },
                          type: 'Misc',
                          limit: 0,
                          veteran: false,
                        },
                        {
                          name: 'Alternate Evolution: Mega to Ultra',
                          description:
                            "An alternate way to reach Ultra without the use of EP. Lacks the flexibility that comes with EP, but allows a Digimon or Bio-warrior to stay in Ultra form indefinitely without using EP. Useful for those who wish to have an Ultra form as their main form. Applies to one Digimon line. Requires that you have already bought an 'Alternate Evolution: Ultimate to Mega' on the line you wish to use this item on. This item is one time use.",
                          price: {
                            base: 54000,
                            adjusted: [{ price: 54000, quantity: 1 }],
                            currency: 'Bits',
                          },
                          type: 'Misc',
                          limit: 0,
                          veteran: true,
                        },
                        {
                          name: 'Alternate Evolution: Rookie to Champion',
                          description:
                            'An alternate way to reach Champion without the use of EP. Lacks the flexibility that comes with EP, but allows a Digimon or Bio-warrior to stay in Champion form indefinitely without using EP. Useful for those who wish to have a Champion or higher level form as their main form. Applies to one Digimon line. This item is one time use.',
                          price: {
                            base: 3000,
                            adjusted: [{ price: 3000, quantity: 1 }],
                            currency: 'Bits',
                          },
                          type: 'Misc',
                          limit: 0,
                          veteran: true,
                        },
                        {
                          name: '2nd Stage Champion Overwrite',
                          description:
                            'Takes a Champion form and increases its power level to Mega. All further Digivolutions are treated two levels above (So an Ultimate is effectively an Ultra in EP cost and power). Applies to one digivolution line. Digivolution line caps out at Ultimate as a result of this upgrade. Requires Champion Base: First Stage Overwrite prior to this upgrade.',
                          price: {
                            base: 18000,
                            adjusted: [{ price: 18000, quantity: 1 }],
                            currency: 'Bits',
                          },
                          type: 'Misc',
                          limit: 0,
                          veteran: true,
                        },
                        {
                          name: 'Hacker Level One: User Access Key',
                          description:
                            "A hacker at this level has only just started developing their hacking abilities and as a result, only have access to the very surface of the Digital World's data. Hacks at this level often involve shabby equipment, throw-able projectiles, melee weapons or minor area of effect hacks. Allows the hacker to create armor capable of withstanding rookie level attacks with a hack allows the hacker to create a weapon capable of piercing rookie level defenses with a hack allows the hacker to hack any solid material in a 1-meter radius from the point they stand, including above and below them. Any hacks the hacker uses will last 3 turns or until the hacker cancels the hack (whichever is shorter.) A hacker may use up to 3 hacks at a time. Note that equipping oneself with a weapon counts as one hack and equipping oneself in an armor set counts as another. Area of effects attacks as well as attacks in general count as one hack.",
                          price: {
                            base: 1500,
                            adjusted: [{ price: 1500, quantity: 1 }],
                            currency: 'Bits',
                          },
                          type: 'Misc',
                          limit: 1,
                          veteran: true,
                          image:
                            'https://cdn.discordapp.com/avatars/113040263206715392/b5fe4a50a36606d9947939627ecdc52a.webp',
                        },
                        {
                          name: 'Hacker Level Two: Local Access Key',
                          description:
                            "A Hacker at level two has had some experimenting with the Digital Worlds data and as a result, has now achieved the feat of being able to dig deeper into the Digital World's data. Hacks at this level often result in decent equipment, the ability to develop large but uncomplicated structures (such as walls or barriers) as well as traps and larger but relatively uncomplicated area of effects (such as causing objects to fall or landslides.)Weapons may involve guns or similar weapons. Allows you to create armor capable of withstanding champion level attacks through your hacks. Allows you to create a weapon capable of piercing through champion level defenses. Allows the hacker to hack any solid material in a 5 meter radius from the point they stand, including above and below. Any hacks the hacker uses will last 4 turns or until the hacker cancels the hack (whichever is shorter.) A hacker may use up to 4 hacks at a time. Note that equipping oneself with a weapon counts as one hack and equipping oneself in an armor set counts as another. Area of effects attacks as well as attacks in general count as one hack. Note: The person must have already bought Hacker Level One for the character in question.",
                          price: {
                            base: 3000,
                            adjusted: [{ price: 3000, quantity: 1 }],
                            currency: 'Bits',
                          },
                          type: 'Misc',
                          limit: 1,
                          veteran: true,
                        },
                        {
                          name: 'Hacker Level Three: Server Access Key',
                          description:
                            "A hacker at this level is no longer a novice and can access a significant amount of the Digital World's data, reaching new layers of Digicode as a result. Allows for the creation of simple machinery as well as energy weapons (such as flamethrowers or guns that shoot electrical pulses), ballista and other powerful stationary weaponry. Allows simplistic vehicles. Allows hackers to change the very properties of the area within their range. Allows you to create armor capable of withstanding ultimate level attacks through your hacks. Allows you to create a weapon capable of piercing through ultimate level defenses. Allows the hacker to hack any solid material in a 20 meter radius from the point they stand, including above and below. Any hacks the hacker uses will last 5 turns or until the hacker cancels the hack (whichever is shorter.) A hacker may give themselves the ability of flight up to the speed of an ultimate level. A hacker may use up to 5 hacks at a time. Note that equipping oneself with a weapon counts as one hack and equipping oneself in an armor set counts as another. Area of effects attacks as well as attacks in general count as one hack. Ability to fly also counts as a hack.Note: The player must have already bought Hacker Level Two for the character in question.",
                          price: {
                            base: 6000,
                            adjusted: [{ price: 6000, quantity: 1 }],
                            currency: 'Bits',
                          },
                          type: 'Misc',
                          limit: 1,
                          veteran: true,
                        },
                        {
                          name: 'Hacker Level Four: Admin Access Key',
                          description:
                            "Having achieved an expert level at their hacking abilities, Hackers at this level have access to the majority of the Digital World's with their skills. This allows them to pull off power armor, tanks and similar vehicles with their hacks. They can now cause minor natural disaster effects with their area of effects within their range. Elaborate walled defenses or buildings can be built with these hacks, as well as mobile weaponry and other complex machinery. Allows you to create armor capable of withstanding mega level attacks through your hacks. Allows you to create a weapon capable of piercing through mega level defenses. Allows the hacker to hack any solid material in a 100 meter radius from the point they are standing, including above and below. Any hacks the hacker uses will last 6 turns or until the hacker cancels the hack (whichever is shorter.) A hacker may give themselves the ability of flight up to the speed of a mega level. A hacker may use up to 5 hacks at a time. Note that equipping oneself with a weapon counts as one hack and equipping oneself in an armor set counts as another. Area of effects attacks as well as attacks in general count as one hack. Ability to fly also counts as a hack. Note: The player must have already bought Hacker Level Three for the character in question.",
                          price: {
                            base: 18000,
                            adjusted: [{ price: 18000, quantity: 1 }],
                            currency: 'Bits',
                          },
                          type: 'Misc',
                          limit: 1,
                          veteran: true,
                        },
                        {
                          name: 'Hacker Level Five: Root Access Key',
                          description:
                            'Having achieved mastery at hacking, a hacker of this level can access almost all the data in the Digital World with their abilities. What they can do with their skills is limited only by their imagination (and the hacking rules.) Allows you to create armor capable of withstanding ultra level attacks through your hacks. Allows you to create a weapon capable of piercing through ultra level defenses. Allows the hacker to hack any solid material in a 500 meter radius from the point they are standing, including above and below. Any hacks the hacker uses will last 7 turns or until the hacker cancels the hack (whichever is shorter.) A hacker may give themselves the ability of flight up to the speed of an ultra level. A hacker may use up to 6 hacks at a time. Note that equipping oneself with a weapon counts as one hack and equipping oneself in an armor set counts as another. Area of effects attacks as well as attacks in general count as one hack. Ability to fly also counts as a hack.Note: The player must have already bought Hacker Level Four for the character in question.',
                          price: {
                            base: 54000,
                            adjusted: [{ price: 54000, quantity: 1 }],
                            currency: 'Bits',
                          },
                          type: 'Misc',
                          limit: 1,
                          veteran: true,
                        },
                        {
                          name: 'Calumon Cookie',
                          description:
                            "A cookie, with a Calumon symbol on it. When eaten, it has a 20% chance of digivolving the digimon to the next level for 4 turns. Form it digivolves into is random and may not necessarily be a part of the Digimon's digivolution line. Does not stack with other Calumon cookies or Mischief cookies. Whether the item succeeds or fails and what the digivolution is, is chosen by a moderator or staff member.",
                          price: {
                            base: 500,
                            adjusted: [{ price: 500, quantity: 14 }],
                            currency: 'Bits',
                          },
                          type: 'Misc',
                          limit: 0,
                          veteran: false,
                        },
                      ],
                      veteran: { value: true, from: 'ANDC/Recoded/DCD' },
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

                    {
                      name: { first: 'Ashley', last: 'Hawke' },
                      gender: 'Female',
                      classes: [
                        { class: 'Hunter', subclass: 'Medium' },
                        { class: 'Summoner', subclass: 'Xros Summoner' },
                      ],
                      personality: 'Blah',
                      history: 'Blah',
                      appearance: 'Blah',
                      type: 'Human',
                      age: 18,
                      partners: [
                        {
                          name: { first: 'White' },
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
                          name: { first: 'Black' },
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
                  ]
                : [],
            ...(index === 0 ? { role: 'Root' } : {}),
          } as Partial<User>)
        : null;
    })
    .filter(Boolean) as Partial<User>[];

  const defaultCurrencies = await getDefaultCurrencies();

  const currencies = {
    ...(Object.fromEntries(
      runtimeTypes.Currency.map((c) => [c, defaultCurrencies[`default${c}`]]),
    ) as { [key in Currency]: number }),
  };

  users.push(
    ...([
      {
        name: 'CrimsonFang',
        email: 'crimsonfang@example.com',
        role: 'Staff',
        avatar:
          'https://cdn.discordapp.com/avatars/113040263206715392/b5fe4a50a36606d9947939627ecdc52a.webp',
        currencies,
      },
      {
        name: 'LunaByte',
        email: 'lunabyte@example.com',
        role: 'Admin',
        avatar:
          'https://cdn.discordapp.com/avatars/113040263206715392/b5fe4a50a36606d9947939627ecdc52a.webp',
        currencies,
      },
      {
        name: 'NeoShroud',
        email: 'neoshroud@example.com',
        role: 'Staff',
        avatar:
          'https://cdn.discordapp.com/avatars/113040263206715392/b5fe4a50a36606d9947939627ecdc52a.webp',
        currencies,
      },
      {
        name: 'ZetaStorm',
        email: 'zetastorm@example.com',
        role: 'Admin',
        avatar:
          'https://cdn.discordapp.com/avatars/113040263206715392/b5fe4a50a36606d9947939627ecdc52a.webp',
        currencies,
      },
      {
        name: 'PixelWraith',
        email: 'pixelwraith@example.com',
        avatar:
          'https://cdn.discordapp.com/avatars/113040263206715392/b5fe4a50a36606d9947939627ecdc52a.webp',
        currencies,
      },
      {
        name: 'EchoDrift',
        email: 'echodrift@example.com',
        avatar:
          'https://cdn.discordapp.com/avatars/113040263206715392/b5fe4a50a36606d9947939627ecdc52a.webp',
        currencies,
      },
      {
        name: 'MidnightGlitch',
        email: 'midnightglitch@example.com',
        avatar:
          'https://cdn.discordapp.com/avatars/113040263206715392/b5fe4a50a36606d9947939627ecdc52a.webp',
        currencies,
      },
      {
        name: 'NovaSaber',
        email: 'novasaber@example.com',
        avatar:
          'https://cdn.discordapp.com/avatars/113040263206715392/b5fe4a50a36606d9947939627ecdc52a.webp',
        currencies,
      },
      {
        name: 'FrostKoi',
        email: 'frostkoi@example.com',
        avatar:
          'https://cdn.discordapp.com/avatars/113040263206715392/b5fe4a50a36606d9947939627ecdc52a.webp',
        currencies,
      },
      {
        name: 'VelvetCircuit',
        email: 'velvetcircuit@example.com',
        avatar:
          'https://cdn.discordapp.com/avatars/113040263206715392/b5fe4a50a36606d9947939627ecdc52a.webp',
        currencies,
      },
      {
        name: 'IronCryptid',
        email: 'ironcryptid@example.com',
        avatar:
          'https://cdn.discordapp.com/avatars/113040263206715392/b5fe4a50a36606d9947939627ecdc52a.webp',
        currencies,
      },
      {
        name: 'CyberBloom',
        email: 'cyberbloom@example.com',
        avatar:
          'https://cdn.discordapp.com/avatars/113040263206715392/b5fe4a50a36606d9947939627ecdc52a.webp',
        currencies,
      },
      {
        name: 'AetherHowl',
        email: 'aetherhowl@example.com',
        avatar:
          'https://cdn.discordapp.com/avatars/113040263206715392/b5fe4a50a36606d9947939627ecdc52a.webp',
        currencies,
      },
      {
        name: 'QuantumRune',
        email: 'quantumrune@example.com',
        avatar:
          'https://cdn.discordapp.com/avatars/113040263206715392/b5fe4a50a36606d9947939627ecdc52a.webp',
        currencies,
      },
      {
        name: 'JadeHex',
        email: 'jadehex@example.com',
        avatar:
          'https://cdn.discordapp.com/avatars/113040263206715392/b5fe4a50a36606d9947939627ecdc52a.webp',
        currencies,
      },
      {
        name: 'SynthKnight',
        email: 'synthknight@example.com',
        avatar:
          'https://cdn.discordapp.com/avatars/113040263206715392/b5fe4a50a36606d9947939627ecdc52a.webp',
        currencies,
      },
      {
        name: 'ChromeVine',
        email: 'chromevine@example.com',
        avatar:
          'https://cdn.discordapp.com/avatars/113040263206715392/b5fe4a50a36606d9947939627ecdc52a.webp',
        currencies,
      },
      {
        name: 'VoidWhisper',
        email: 'voidwhisper@example.com',
        avatar:
          'https://cdn.discordapp.com/avatars/113040263206715392/b5fe4a50a36606d9947939627ecdc52a.webp',
        currencies,
      },
      {
        name: 'RuneSpark',
        email: 'runespark@example.com',
        avatar:
          'https://cdn.discordapp.com/avatars/113040263206715392/b5fe4a50a36606d9947939627ecdc52a.webp',
        currencies,
      },
      {
        name: 'GhostPatch',
        email: 'ghostpatch@example.com',
        avatar:
          'https://cdn.discordapp.com/avatars/113040263206715392/b5fe4a50a36606d9947939627ecdc52a.webp',
        currencies,
      },
    ] as const),
  );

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
