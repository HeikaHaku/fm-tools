import { ShopModel } from '~~/server/models';
import ShopList from '~~/server/data/shops.json';

let hasSeeded = false;

export async function seedShops() {
  if (hasSeeded || (await ShopModel.estimatedDocumentCount()) > 0) return; // Prevent multiple seeds
  hasSeeded = true;

  console.log('Seeding shops...');

  // @ts-expect-error ShopList is not typed to match the Shop interface
  // This is a workaround, as certain properties are excluded in the JSON file
  // which will be set to default values in the model
  const shops: Shop[] = (ShopList as Shop[]).map((shop) => {
    let uncategorized: Category | undefined;

    shop.inventory = (shop.inventory ??= []).reduce((acc, category) => {
      if (!category.name) {
        if (!uncategorized)
          // Check if we already found an uncategorized category
          uncategorized = acc.find((cat) => cat.name === 'Uncategorized');
        if (!uncategorized) {
          // If not, create a new one
          uncategorized = { name: 'Uncategorized', items: [] };
          acc.push(uncategorized);
        }
        (uncategorized.items ??= []).push(...category.items);
      } else acc.push(category);

      return acc;
    }, [] as Category[]);

    return shop;
  });

  for (const shop of shops) {
    const seeded = await ShopModel.updateOne(
      { name: shop.name },
      { $setOnInsert: shop },
      { upsert: true },
    ).exec();

    if (seeded.upsertedCount === 0 && seeded.matchedCount === 0) {
      hasSeeded = false; // Reset the flag on error
      throw new Error(`Failed to seed shop: ${shop.name}`);
    }
  }
}
