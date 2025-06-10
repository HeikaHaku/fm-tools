export const useCardColors = (character: Ref<Character | Partner>) => {
  const cardColors: ClassColorMap = {
    Tamer: {
      color: '#1976d2', // Blue
      textColor: '#ffffff',
      subclasses: {
        'Crest Tamer': '#4dabf5', // Light Blue
        'Armor Tamer': '#00acc1', // Teal
        'Power Tamer': '#7c4dff', // Purple
        'Soul Tamer': '#c2185b', // Pinkish Red
        'Hacker Tamer': '#ff8f00', // Amber
      },
    },
    Hunter: {
      color: '#6d4c41', // Brown
      textColor: '#ffffff',
      subclasses: {
        Medium: '#8d6e63', // Light Brown
        'Bio-Warrior': '#455a64', // Blue Grey
        'Soul Artist': '#5e35b1', // Deep Purple
        Materializer: '#009688', // Teal
      },
    },
    Summoner: {
      color: '#2e7d32', // Green
      textColor: '#ffffff',
      subclasses: {
        'Xros Summoner': '#43a047', // Light Green
        Generalist: '#81c784', // Pale Green
      },
    },
    'Partner Digimon': {
      color: '#780606', // Blood Red
      textColor: '#ffffff',
    },
    'Lone Digimon': {
      color: '#8e24aa', // Purple
      textColor: '#ffffff',
    },
    'Pack Leader': {
      color: '#f4511e', // Strong Orange
      textColor: '#ffffff',
    },
  };

  const cardColor = computed(() => {
    const [front, back] = character.value.classes.map((cls) => ({
      color: cardColors[cls!.class]!.color,
      textColor: cardColors[cls!.class]!.textColor,
      ...(cls?.subclass
        ? { subclass: cardColors[cls!.class]!.subclasses?.[cls?.subclass] }
        : {}),
    }));

    return { front: front!, back };
  });

  return { cardColor, colors: cardColors };
};
