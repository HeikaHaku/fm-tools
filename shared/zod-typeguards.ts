export function isCharacter(
  character: Character | Partner,
): character is Character {
  return Boolean((character as Character).partners);
}
