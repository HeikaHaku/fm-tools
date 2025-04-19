import FormulaModel from '~/server/models/formula';

export default defineEventHandler(async (event) => {
  // TODO: Auth check, Role check, Audit
  await connectMongoose();

  const id = event.context.params?.id;
  if (!id)
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'Formula ID or Name is required',
    });

  const formula = await FormulaModel.findOneAndDelete({
    $or: [{ _id: id }, { name: id }],
  });

  if (!formula)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: `Formula ${id} not found`,
    });

  return {
    message: `Formula ${formula.name} deleted successfully`,
    formula,
  };
});
