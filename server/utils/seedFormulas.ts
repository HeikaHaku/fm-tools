import { FormulaModel } from '~~/server/models';

let hasSeeded = false;

export async function seedFormulas() {
  if (hasSeeded || (await FormulaModel.estimatedDocumentCount()) > 0) return; // Prevent multiple seeds
  hasSeeded = true;

  console.log('Seeding formulas...');

  const formulas: Formula[] = [
    {
      name: 'EPCost',
      formula: `function EPCost(...digimon) {
  let sum = 0;
  for (const i of digimon) sum += i;
  return sum * 1.5;
}`,
    },
    {
      name: 'FormCP',
      formula: `function FormCP(...digimon) {
  let sum = 0;
  for (const i of digimon) sum += i;
  return sum * 1.5;
}`,
    },
    {
      name: 'topicBits',
      formula: `function topicBits(topic, plot=false) {
  let lengths = {long: plot ? 1750 : 1250, medium: plot ? 1400 : 1000, short: plot ? 1050 : 750};
  
  let ret = [];
  
  for (t of topic) {
    ret.push({total: lengths[t.length] * t.pages, name: t.name});
  }
  
  return ret;
}`,
    },
  ];

  for (const formula of formulas) {
    const seeded = await FormulaModel.updateOne(
      { name: formula.name },
      { $setOnInsert: formula },
      { upsert: true },
    ).exec();

    if (seeded.upsertedCount === 0 && seeded.matchedCount === 0) {
      hasSeeded = false; // Reset the flag on error
      throw new Error(`Failed to seed power level: ${formula.name}`);
    }
  }
}
