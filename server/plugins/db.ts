// Initialize the database connection and seed the database if needed.
export default defineNitroPlugin(async () => await connectMongoose());
