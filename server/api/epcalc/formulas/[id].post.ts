import FormulaModel from '~~/server/models/formula';
import Audits from '~~/server/models/audit';
import { formulaSchema } from '~~/shared/zod';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const { user } = await requireRole('Staff', event);

  const result = formulaSchema.safeParse(await readBody<Formula>(event));
  if (!result.success)
    return createError({
      statusCode: 400,
      message: 'Invalid formula data',
      data: z.treeifyError(result.error),
    });

  const body = result.data;
  const id = event.context.params?.id;

  if (!id)
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'Formula ID or Name is required',
    });

  await validateFormula(body.formula, body.name);

  const formula = await FormulaModel.findOneAndUpdate(
    { $or: idOrNameQuery(id, 'name') },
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
    member: user.name,
    action: 'Updated Formula',
    other: formula.name,
  });

  return formula;
});
