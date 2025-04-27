import { ShopModel } from '~~/server/models';
// import ShopList from '~~/server/data/shops.json';

let hasSeeded = false;

export async function seedShops() {
  if (hasSeeded) return; // Prevent multiple seeds
  hasSeeded = true;

  console.log('Seeding shops...');

  // TODO: Implement the seeding logic for shops
  const shops: Shop[] = [];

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
