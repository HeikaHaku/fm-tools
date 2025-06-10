import { describe, expect, it } from 'vitest';
import classList from '~~/server/data/classes.json';

const classes = Object.keys(classList['Human']).concat(
  Object.keys(classList['Digimon']),
);

const character = ref({ classes: [] } as unknown as Character);

describe('Card Colors Composable', () => {
  it('should include all classes in the card colors', () => {
    const { colors } = useCardColors(character);
    const classNames = Object.keys(colors);

    classes.forEach((className) => {
      expect(classNames).toContain(className);
    });
  });

  it('should include all subclasses in their respective classes', () => {
    const { colors } = useCardColors(character);
    const classNames = Object.keys(colors);

    const subclasses = classNames.flatMap((className) => {
      return Object.keys(colors[className]!.subclasses || {});
    });

    const expectedSubclasses = Object.values(classList).flatMap((type) =>
      Object.values(type).flatMap((cls) =>
        cls.subclasses.flatMap((subclass) => subclass.name),
      ),
    );

    expectedSubclasses.forEach((subclass) => {
      expect(subclasses).toContain(subclass);
    });
  });

  it('should return correct card colors for a character', () => {
    const { cardColor, colors } = useCardColors(character);
    const classOne = { class: 'Tamer', subclass: 'Crest Tamer' };
    const classTwo = { class: 'Hunter', subclass: 'Medium' };
    character.value.classes = [classOne, classTwo];

    // Why hard-code the values when they can change? Just use the composable to compare.
    expect(colors[classOne.class]).toBeDefined();
    expect(cardColor.value.front.color).toBe(colors[classOne.class]!.color); // Tamer color
    expect(cardColor.value.front.textColor).toBe(
      colors[classOne.class]!.textColor,
    ); // Tamer text color
    expect(
      colors[classOne.class]!.subclasses![classOne.subclass],
    ).toBeDefined();
    expect(cardColor.value.front.subclass).toBe(
      colors[classOne.class]!.subclasses![classOne.subclass],
    ); // Crest Tamer color

    expect(colors[classTwo.class]).toBeDefined();
    expect(cardColor.value.back!.color).toBe(colors[classTwo.class]!.color); // Hunter color
    expect(cardColor.value.back!.textColor).toBe(
      colors[classTwo.class]!.textColor,
    ); // Hunter text color
    expect(
      colors[classTwo.class]!.subclasses![classTwo.subclass],
    ).toBeDefined();
    expect(cardColor.value.back!.subclass).toBe(
      colors[classTwo.class]!.subclasses![classTwo.subclass],
    ); // Medium color

    const classThree = { class: 'Partner Digimon' };
    character.value.classes = [classThree];
    expect(colors[classThree.class]).toBeDefined();
    expect(cardColor.value.front.color).toBe(colors[classThree.class]!.color);
    expect(cardColor.value.front.textColor).toBe(
      colors[classThree.class]!.textColor,
    ); // Partner Digimon color
    expect(cardColor.value.front.subclass).toBeUndefined(); // No subclass for Partner Digimon
    expect(cardColor.value.back).toBeUndefined(); // No back color for single class
  });
});
