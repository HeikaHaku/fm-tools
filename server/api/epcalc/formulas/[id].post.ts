import FormulaModel from '~/server/models/formula';

export default defineEventHandler(async (event) => {
  // TODO: Auth check, Role check, Audit
  await connectMongoose();

  const body = await readBody<Formula>(event);
  const id = event.context.params?.id;

  if (!id)
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'Formula ID or Name is required',
    });

  await validateFormula(body.formula, body.name);

  const formula = await FormulaModel.findOneAndUpdate(
    { $or: [{ _id: id }, { name: id }] },
    body,
    { new: true },
  );

  if (!formula)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: `Formula ${id} not found`,
    });

  return formula;
});
