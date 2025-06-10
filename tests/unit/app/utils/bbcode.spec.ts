import { describe, expect, it } from 'vitest';

const mockPartner: Partner = {
  _id: 'partner1',
  name: { first: 'Test' },
  gender: 'Female',
  classes: [{ class: 'Partner Digimon' }],
  line: { 'Rookie/Child': ['Testmon'] },
  personality: 'Test Personality',
  history: 'Test history',
  appearance: 'Test appearance',
  type: 'Digimon',
  currentForm: 'Testmon',
  mainForm: 'Testmon',
  defining: 'Test defining marks',
  custom: false,
};

const mockCharacter: Character = {
  _id: 'character1',
  name: { first: 'Test', last: 'Character' },
  gender: 'Male',
  classes: [{ class: 'Tamer', subclass: 'Tamer Subclass' }],
  personality: 'Test Personality',
  history: 'Test history',
  appearance: 'Test appearance',
  type: 'Human',
  age: 25,
  partners: [mockPartner],
  ep: 100,
  inventory: [],
  veteran: { value: false },
  credits: [],
  coupons: [],
};

const mockCharacter2: Character = {
  ...mockCharacter,
  classes: [
    { class: 'Tamer', subclass: 'Tamer Subclass' },
    { class: 'Secondary Class', subclass: 'Secondary Subclass' },
  ],
  veteran: { value: true, from: 'ANDC/Recoded/DCD' },
  line: {
    'Rookie/Child': ['Testmon', 'Testmon Black'],
    'Champion/Adult': ['Testmon Champion'],
    'Ultimate/Perfect': [],
    Armor: ['Testmon Armor'],
  },
};

const mockCustom: CustomDigimon = {
  _id: 'custom1',
  type: 'Digimon',
  creator: 'user1',
  custom: true,
  forms: {
    'Rookie/Child': [
      {
        name: 'Custom Rookie',
        attacks: [
          {
            name: 'Custom Attack #1',
            description: 'Custom attack description',
          },
        ],
        description: 'Custom Rookie Description',
        abilities: [
          {
            name: 'Custom Ability #1',
            description: 'Custom ability description',
          },
        ],
        image: 'https://example.com/custom-rookie.png',
        other: 'Some other info',
      },
    ],
  },
};

const mockCustom2: CustomDigimon = {
  ...mockCustom,
  forms: {
    ...mockCustom.forms,
    'Fresh/Baby I': undefined,
    'In-Training/Baby II': undefined,
    'Champion/Adult': [
      {
        name: 'Custom Champion',
        attacks: [],
        description: 'Custom Champion Description',
        abilities: [],
      },
    ],
    'Ultimate/Perfect': [
      {
        name: 'Custom Ultimate 1',
        attacks: [],
        description: 'Custom Ultimate Description',
        abilities: [],
      },
      {
        name: 'Custom Ultimate 2',
        attacks: [],
        description: 'Custom Ultimate Description',
        abilities: [],
      },
    ],
    'Mega/Ultimate': [
      {
        name: 'Custom Mega 1',
        attacks: [],
        description: 'Custom Mega Description',
        abilities: [],
      },
      {
        name: 'Custom Mega 2',
        attacks: [],
        description: 'Custom Mega Description',
        abilities: [],
      },
    ],
  },
};

describe('BBCode Utility', () => {
  it('should convert partner to BBCode', () => {
    const bbcode = getPartnerBBCode(mockPartner, mockCharacter.veteran);
    expect(bbcode).toContain('[size=14]Digimon Profile:[/size]');
    expect(bbcode).toContain('[b]Nickname:[/b] Test');
    expect(bbcode).toContain('[b]Current Form:[/b] Testmon');
    expect(bbcode).toContain('[b]Defining Marks[/b]: Test defining marks');
    expect(bbcode).toContain('[b]Personality:[/b] Test Personality');
    expect(bbcode).toContain('[b]History:[/b] Test history');
    expect(bbcode).toContain('[b]Appearance:[/b] Test appearance');
    expect(bbcode).toContain('[b]Line:[/b] Egg → Rookie/Child: Testmon');
  });

  it('should convert character to BBCode', () => {
    const bbcode = getBBCode(mockCharacter, mockCharacter.veteran, true);
    expect(bbcode).toContain('[size=14]Tamer Profile:[/size]');
    expect(bbcode).toContain('[b]Name:[/b] Test Character');
    expect(bbcode).toContain('[b]Age:[/b] 25');
    expect(bbcode).toContain('[b]Gender:[/b] Male');
    expect(bbcode).toContain('[b]Class:[/b] Tamer');
    expect(bbcode).toContain('[b]Subclass:[/b] Tamer Subclass');
    expect(bbcode).toContain('\n[hr]\n');
    expect(bbcode).toContain('[size=14]Digimon Profile:[/size]');
    // No need to repeat all partner, just want to confirm it exists

    const bbcode2 = getBBCode(mockCharacter2, mockCharacter2.veteran, false);
    expect(bbcode2).toContain('[b]Secondary Class:[/b] Secondary Class');
    expect(bbcode2).toContain('[b]Secondary Subclass:[/b] Secondary Subclass');
    expect(bbcode2).toContain('[b]Veteran:[/b] ANDC/Recoded/DCD');
    expect(bbcode2).toContain(
      '[b]Line:[/b] Rookie/Child: [Testmon, Testmon Black] → Champion/Adult: Testmon Champion // Armor: Testmon Armor',
    );
  });

  it('should convert custom Digimon to BBCode', () => {
    const bbcode = getBBCode(mockCustom);
    expect(bbcode).toContain('[size=14]Custom Digimon Entry:[/size]');
    expect(bbcode).toContain('[b]Name:[/b] Custom Rookie');
    expect(bbcode).toContain('[b]Level:[/b] Rookie/Child');
    expect(bbcode).toContain('[b]Description:[/b] Custom Rookie Description');
    expect(bbcode).toContain('[b]Abilities:[/b]');

    expect(bbcode).toContain(
      '[b]Custom Ability #1:[/b] Custom ability description',
    );
    expect(bbcode).toContain('[b]Attacks:[/b]');
    expect(bbcode).toContain(
      '[b]Custom Attack #1:[/b] Custom attack description',
    );
    expect(bbcode).toContain(
      '[b]Image:[/b] [img]https://example.com/custom-rookie.png[/img]',
    );
    expect(bbcode).toContain('[b]Other:[/b] Some other info');

    const bbcode2 = getBBCode(mockCustom2);
    expect(bbcode2).toContain('[b]Name:[/b] Custom Champion');
    expect(bbcode2).toContain('[b]Level:[/b] Champion/Adult');
    expect(bbcode2).toContain('[b]Digivolves from:[/b] Custom Rookie');
    expect(bbcode2).toContain('[b]Digivolves to:[/b] Custom Champion');
    expect(bbcode2).toContain(
      '[b]Digivolves from:[/b] Custom Ultimate 1, Custom Ultimate 2',
    );
    expect(bbcode2).toContain(
      '[b]Digivolves to:[/b] Custom Mega 1, Custom Mega 2',
    );
  });

  it('should handle a single custom digimon form', () => {
    const bbcode = getBBCode(mockCustom.forms['Rookie/Child']![0]!, {
      level: 'Rookie/Child',
    });
    expect(bbcode).toContain('[size=14]Custom Digimon Entry:[/size]');
    expect(bbcode).toContain('[b]Name:[/b] Custom Rookie');
    expect(bbcode).toContain('[b]Level:[/b] Rookie/Child');
    expect(bbcode).toContain('[b]Description:[/b] Custom Rookie Description');
    // No need to repeat the entire form check, as it is already covered in the main custom Digimon test
  });

  it('should throw an error for invalid character type', () => {
    expect(() => {
      getBBCode({} as Character);
    }).toThrow('Invalid character type');
  });
});
