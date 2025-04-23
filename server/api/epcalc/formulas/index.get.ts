import FormulaModel from '~~/server/models/formula';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  await requireRole('Staff', event);

  const formulas = await FormulaModel.find()
    .sort({ name: 1 })
    .lean<Formula[]>()
    .exec();

  if (!formulas)
    throw createError({
      statusCode: 500,
      statusMessage: 'Internal Server Error',
      message: 'Failed to get formulas',
    });

  return formulas;
});
