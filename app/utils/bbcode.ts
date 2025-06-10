import {
  getCharType,
  isDigimon,
  isHuman,
  isCustomDigimonForm,
} from '~~/shared/type-guards';

function _rpgCharacterToBBCode(
  character: RPGCharacter,
  veteran?: Character['veteran'],
) {
  const bbcode: string[] = [];

  const isTamer = isHuman(character);

  bbcode.push(
    `[size=14]${isTamer ? 'Tamer' : 'Digimon'} Profile:[/size]`,
    `[size=7][b]General:[/b][/size]`,
    `[b]${isTamer ? 'Name' : 'Nickname'}:[/b] ${character.name.first}${character.name.last ? ` ${character.name.last}` : ''}`,
    isTamer ? `[b]Age:[/b] ${character.age}` : '',
    `[b]Gender:[/b] ${character.gender}`,
    `[b]Class:[/b] ${character.classes[0].class}`,
    character.classes?.[0].subclass
      ? `[b]Subclass:[/b] ${character.classes[0].subclass}`
      : '',
    character.classes?.[1]
      ? `[b]Secondary Class:[/b] ${character.classes[1].class}`
      : '',
    character.classes?.[1]?.subclass
      ? `[b]Secondary Subclass:[/b] ${character.classes[1].subclass}`
      : '',
    veteran?.value ? `[b]Veteran:[/b] ${veteran.from}` : '',
    isDigimon(character) ? `[b]Main Form:[/b] ${character.mainForm}` : '',
    isDigimon(character) ? `[b]Current Form:[/b] ${character.currentForm}` : '',
  );

  if (character.line) {
    const line = Object.entries(character.line).reduce(
      (ln, [level, forms]) => {
        if (!forms.length) return ln;
        const sep = level === 'Armor' ? '//' : '→';
        const list = forms.length > 1 ? `[${forms.join(', ')}]` : forms[0];
        return `${ln} ${ln ? sep : ''} ${level}: ${list}`;
      },
      !isTamer ? 'Egg' : '',
    );
    bbcode.push(`[b]Line:[/b] ${line.trim()}`);
  }

  bbcode.push(
    `[size=7][b]About your ${isTamer ? 'Tamer' : 'Digimon'}:[/b][/size]`,
    `[b]Appearance:[/b] ${character.appearance}`,
    `[b]Personality:[/b] ${character.personality}`,
    isDigimon(character) && character.defining
      ? `[b]Defining Marks[/b]: ${character.defining}`
      : '',
    `[b]History:[/b] ${character.history}`,
  );

  return bbcode.filter(Boolean).join('\n');
}

function _abilityToBBCode(
  ability: CustomDigimonSingleForm['abilities' | 'attacks'][number],
) {
  const { name, description } = ability;
  return `[b]${name}:[/b] ${description}`;
}

function _customDigimonFormBBCode(
  form: CustomDigimonSingleForm,
  {
    level,
    from,
    to,
  }: {
    level: SelectableLevel;
    from?: string;
    to?: string;
  },
) {
  const bbcode: string[] = [];

  bbcode.push(
    `[size=14]Custom Digimon Entry:[/size]`,
    `[b]Name:[/b] ${form.name}`,
    `[b]Level:[/b] ${level}`,
    `[b]Description:[/b] ${form.description}`,
    from ? `[b]Digivolves from:[/b] ${from}` : '',
    to ? `[b]Digivolves to:[/b] ${to}` : '',
    form.abilities.length
      ? `[b]Abilities:[/b]\n${form.abilities.map(_abilityToBBCode).join('\n\n')}`
      : '',
    form.attacks.length
      ? `[b]Attacks:[/b]\n${form.attacks.map(_abilityToBBCode).join('\n\n')}`
      : '',
    form.image ? `[b]Image:[/b] [img]${form.image}[/img]` : '',
    form.other ? `[b]Other:[/b] ${form.other}` : '',
  );

  return bbcode.filter(Boolean).join('\n');
}

function _customDigimonToBBCode(character: CustomDigimon) {
  const bbcode: string[] = [];

  for (const level of Object.keys(character.forms)) {
    let from: string = '';
    let to: string = '';

    if (!['Armor', 'Fresh/Baby I'].includes(level)) {
      const fromIndex =
        runtimeTypes.ArmorLevel.indexOf(level as SelectableLevel) - 1;
      const fromLevel = runtimeTypes.ArmorLevel[fromIndex] as SelectableLevel;
      if (fromLevel in character.forms) {
        from = (character.forms[fromLevel as SelectableLevel] ?? [])
          ?.map((f) => f.name)
          .join(', ');
      }
    }
    if (!['Armor', 'Ultra/Super Ultimate'].includes(level)) {
      const toIndex =
        runtimeTypes.ArmorLevel.indexOf(level as SelectableLevel) + 1;
      const toLevel = runtimeTypes.ArmorLevel[toIndex] as SelectableLevel;
      if (toLevel in character.forms) {
        to = (character.forms[toLevel as SelectableLevel] ?? [])
          ?.map((f) => f.name)
          .join(', ');
      }
    }

    bbcode.push(
      (character.forms[level as SelectableLevel] ?? [])
        .map((f) =>
          _customDigimonFormBBCode(f, {
            level: level as SelectableLevel,
            from,
            to,
          }),
        )
        .filter(Boolean)
        .join('\n[hr]\n'),
    );
  }

  return bbcode.filter(Boolean).join('\n[hr]\n');
}

export function getBBCode(
  character: Character | CustomDigimon | CustomDigimonSingleForm,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  args?: any,
  partners: boolean = true,
) {
  if (isCustomDigimonForm(character))
    return _customDigimonFormBBCode(character, args!);
  else
    switch (getCharType(character)) {
      case 'Custom Digimon':
        return _customDigimonToBBCode(character as CustomDigimon);
      case 'Human':
      case 'Digimon':
        return [
          _rpgCharacterToBBCode(
            character as RPGCharacter,
            (character as Character).veteran,
          ),
          ...(partners
            ? (character as Character).partners.map((partner) =>
                _rpgCharacterToBBCode(partner),
              )
            : []),
        ].join('\n[hr]\n');
    }
}

export function getPartnerBBCode(
  partner: Partner,
  veteran?: Character['veteran'],
) {
  return _rpgCharacterToBBCode(partner, veteran);
}
