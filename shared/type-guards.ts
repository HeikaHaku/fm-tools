export * from './zod-typeguards';

export function isHuman(
  character: RPGCharacter | CustomDigimon,
): character is Human {
  return character.type === 'Human';
}

export function isDigimon(
  character: RPGCharacter | CustomDigimon,
): character is Digimon {
  return character.type === 'Digimon';
}

export function isCustomDigimon(
  character: RPGCharacter | CustomDigimon,
): character is CustomDigimon {
  return (
    isDigimon(character) &&
    (character as Digimon | CustomDigimon).custom === true
  );
}

export function getCharType(character: RPGCharacter | CustomDigimon) {
  switch (true) {
    case isHuman(character):
      return 'Human';
    case isCustomDigimon(character):
      return 'Custom Digimon';
    case isDigimon(character):
      return 'Digimon';
    default:
      throw new Error('Invalid character type');
  }
}

export function isMainCharacter(
  character: RPGCharacter | CustomDigimon,
): character is Character {
  return character && 'partners' in character;
}
