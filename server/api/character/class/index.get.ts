import type { PipelineStage } from 'mongoose';
import ClassModel from '~~/server/models/class';

export default defineEventHandler(async (event) => {
  await connectMongoose();

  const { user } = await getUserSession(event);
  const isStaff = user?.role && user.role !== 'Member';

  const pipeline: PipelineStage[] = [
    { $match: isStaff ? {} : { hidden: false } },
  ];

  if (!isStaff) {
    pipeline.push({
      $addFields: {
        subclasses: {
          $filter: {
            input: '$subclasses',
            as: 'sc',
            cond: { $ne: ['$$sc.hidden', true] },
          },
        },
      },
    });
  }

  const classes = await ClassModel.aggregate<CharacterClass>(pipeline).exec();

  if (!classes || classes.length === 0) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Internal Server Error',
      message: classes ? 'No classes found' : 'Failed to fetch classes',
    });
  }

  return classes;
});
