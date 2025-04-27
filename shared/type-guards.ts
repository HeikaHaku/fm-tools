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
  if (isHuman(character)) {
    return 'Human';
  } else if (isCustomDigimon(character)) {
    return 'Custom Digimon';
  } else if (isDigimon(character)) {
    return 'Digimon';
  }
  throw new Error('Invalid character type');
}

export function isCharacter(
  character: Character | Partner,
): character is Character {
  return Boolean((character as Character).partners);
}
