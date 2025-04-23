import FormulaModel from '~~/server/models/formula';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const id = event.context.params?.id;
  if (!id)
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'Formula ID or Name is required',
    });

  const body = await readBody<unknown[]>(event);

  if (!body || !Array.isArray(body))
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'Body must be an array',
    });

  const formula = await FormulaModel.findOne({
    $or: [{ _id: id }, { name: id }],
  })
    .lean<Formula>()
    .exec();

  if (!formula)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: `Formula ${id} not found`,
    });

  return await runFormula(formula.formula, formula.name, body);
});
