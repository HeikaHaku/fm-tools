// Initialize the database connection and seed the database if needed.
export default defineNitroPlugin(async () => {
  await connectMongoose();

  try {
    console.log('Seeding database...');
    console.time('Seeding complete');
    await seedConfig();
    await seedPowerLevels();
    await seedFormulas();
    await seedClasses();
    await seedShops();
    await seedUsers();
    console.timeEnd('Seeding complete');
  } catch (err) {
    console.error('Error during database seeding:', err);
    throw err; // Rethrow to ensure the error is caught by Nitro
  }
});
