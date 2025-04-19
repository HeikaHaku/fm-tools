import FormulaModel from '~/server/models/formula';

export default defineEventHandler(async () => {
  // TODO: Auth check, Role check, Audit
  await connectMongoose();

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
