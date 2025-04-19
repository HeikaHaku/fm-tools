import FormulaModel from '~/server/models/formula';

export default defineEventHandler(async (event) => {
  // TODO: Auth check, Role check, Audit
  await connectMongoose();

  const body = await readBody<Formula>(event);

  await validateFormula(body.formula, body.name);

  const formula = await FormulaModel.create<Formula>(body);
  if (!formula)
    throw createError({
      statusCode: 500,
      statusMessage: 'Internal Server Error',
      message: 'Failed to create formula.',
    });

  return formula;
});
