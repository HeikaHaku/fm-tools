import FormulaModel from '~/server/models/formula';
import Audits from '~/server/models/audit';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const { user } = await requireRole('Staff', event);

  const id = event.context.params?.id;
  if (!id)
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'Formula ID or Name is required',
    });

  const formula = await FormulaModel.findOneAndDelete({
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

  await Audits.create({
    member: user.username,
    action: 'Deleted Formula',
    other: formula.name,
  });

  return {
    message: `Formula ${formula.name} deleted successfully`,
    formula,
  };
});
