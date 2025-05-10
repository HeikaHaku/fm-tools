import { ClassModel } from '~~/server/models';
import classList from '~~/server/data/classes.json';

let hasSeeded = false;

export async function seedClasses() {
  if (hasSeeded || (await ClassModel.estimatedDocumentCount()) > 0) return; // Prevent multiple seeds
  hasSeeded = true;

  console.log('Seeding classes...');

  const classes: CharacterClass[] = Object.entries(classList).reduce(
    (list, [type, classes]) => {
      list.push(
        ...Object.entries(classes).reduce((list, [name, cls]) => {
          const classData: CharacterClass = {
            name,
            type: type as CharType,
            description: cls.description,
            hidden: Boolean((cls as CharacterClass)?.hidden),
            subclasses: cls.subclasses?.map((subclass) => ({
              name: subclass.name,
              description: subclass.description,
              hidden: Boolean((subclass as CharacterSubclass)?.hidden),
            })),
          };
          list.push(classData);
          return list;
        }, [] as CharacterClass[]),
      );
      return list;
    },
    [] as CharacterClass[],
  );

  for (const cls of classes) {
    const seeded = await ClassModel.updateOne(
      { name: cls.name },
      { $setOnInsert: cls },
      { upsert: true },
    ).exec();

    if (seeded.upsertedCount === 0 && seeded.matchedCount === 0) {
      hasSeeded = false; // Reset the flag on error
      throw new Error(`Failed to seed class: ${cls.name}`);
    }
  }
}
