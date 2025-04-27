import dedent from 'dedent';
import { getCharType, isDigimon, isHuman } from '~~/shared/type-guards';

function _rpgCharacterToBBCode(
  character: RPGCharacter,
  veteran?: Character['veteran'],
) {
  let bbcode = dedent`
    [size=14]${isHuman(character) ? 'Tamer' : 'Digimon'} Profile:[/size]
    [size=7][b]General:[/b][/size]
    [b]${isHuman(character) ? 'Name' : 'Nickname'}:[/b] ${character.name.first}${character.name.last ? ` ${character.name.last}` : ''}
  `;

  if (isHuman(character)) bbcode += `\n[b]Age:[/b] ${character.age}`;

  bbcode += dedent`
    \n[b]Gender:[/b] ${character.gender}
    [b]Class:[/b] ${character.classes?.[0].class}
  `;

  if (character.classes?.[0].subclass)
    bbcode += `\n[b]Subclass:[/b] ${character.classes[0].subclass}`;
  if (character.classes?.[1]) {
    bbcode += `\n[b]Secondary Class:[/b] ${character.classes[1].class}`;
    if (character.classes?.[1].subclass)
      bbcode += `\n[b]Secondary Subclass:[/b] ${character.classes[1].subclass}`;
  }

  if (veteran?.value) bbcode += `\n[b]Veteran:[/b] ${veteran.from}`;

  if (isDigimon(character))
    bbcode += dedent`
    \n[b]Main Form:[/b] ${character.mainForm}
    [b]Current Form:[/b] ${character.currentForm}
  `;

  let line: string = '';
  if (isDigimon(character)) line = 'Egg';

  if (character.line)
    line += Object.entries(character.line).reduce((ln, [level, forms]) => {
      if (!forms.length) return ln;
      const separator = level === 'Armor' ? '//' : '→';
      ln += ` ${separator} ${level}: ${forms.length > 1 ? `[${forms.join(', ')}]` : forms[0]}`;
      return ln;
    }, '');

  if (line) bbcode += `\n[b]Line:[/b] ${line}`;

  bbcode += dedent`
    \n[size=7][b]About your ${isHuman(character) ? 'Tamer' : 'Digimon'}:[/b][/size]
    [b]Appearance:[/b] ${character.appearance}
    [b]Personality:[/b] ${character.personality}
  `;

  if (isDigimon(character) && character.defining)
    bbcode += `\n[b]Defining Marks[/b]: ${character.defining}`;
  bbcode += `\n[b]History:[/b] ${character.history}\n`;

  return bbcode.trim();
}

// TODO: Implement this function
function _customDigimonToBBCode(_character: CustomDigimon) {}

export function getBBCode(character: Character | CustomDigimon) {
  switch (getCharType(character)) {
    case 'Custom Digimon':
      return _customDigimonToBBCode(character as CustomDigimon);
    case 'Human':
    case 'Digimon':
      return (
        _rpgCharacterToBBCode(
          character as Character,
          (character as Character).veteran,
        ) +
        (character as Character).partners
          .map((partner) => _rpgCharacterToBBCode(partner))
          .join('\n[hr]\n')
      );
    default:
      throw new Error('Invalid character type');
  }
}

export function getPartnerBBCode(
  partner: Partner,
  veteran?: Character['veteran'],
) {
  return _rpgCharacterToBBCode(partner, veteran);
}
