import FormulaModel from '~/server/models/formula';
import Audits from '~/server/models/audit';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const { user } = await requireRole('Staff', event);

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
  )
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
    action: 'Updated Formula',
    other: formula.name,
  });

  return formula;
});
