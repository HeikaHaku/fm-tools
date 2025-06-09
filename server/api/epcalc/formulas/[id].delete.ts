import FormulaModel from '~~/server/models/formula';
import Audits from '~~/server/models/audit';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const { user } = await requireRole('Staff', event);

  const id = getRouterParam(event, 'id', { decode: true });
  if (!id)
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'Formula ID or Name is required',
    });

  const formula = await FormulaModel.findOneAndDelete({
    $or: idOrNameQuery(id, 'name'),
  })
    .lean<Formula>()
    .exec();

  if (!formula)
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: `Formula ${id} not found`,
    });

  await Audits.create({
    member: user.name,
    action: 'Deleted Formula',
    other: formula.name,
  });

  return {
    message: `Formula ${formula.name} deleted successfully`,
    formula,
  };
});
