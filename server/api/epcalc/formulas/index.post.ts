import FormulaModel from '~/server/models/formula';
import Audits from '~/server/models/audit';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const { user } = await requireRole('Staff', event);

  const body = await readBody<Formula>(event);

  await validateFormula(body.formula, body.name);

  const formula = await FormulaModel.create<Formula>(body);

  if (!formula)
    throw createError({
      statusCode: 500,
      statusMessage: 'Internal Server Error',
      message: 'Failed to create formula.',
    });

  await Audits.create({
    member: user.username,
    action: 'Created Formula',
    other: formula.name,
  });

  return formula;
});
