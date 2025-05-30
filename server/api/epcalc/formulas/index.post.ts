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

  await validateFormula(body.formula, body.name);

  const formula = await FormulaModel.create<Formula>(body);

  if (!formula)
    throw createError({
      statusCode: 500,
      statusMessage: 'Internal Server Error',
      message: 'Failed to create formula.',
    });

  await Audits.create({
    member: user.name,
    action: 'Created Formula',
    other: formula.name,
  });

  return formula;
});
