import mongoose, { Schema, model, type Model } from 'mongoose';

const CustomDigimonSchema = new Schema<CustomDigimon>({
  type: { type: String, required: true, default: 'Digimon' },
  creator: { type: mongoose.Types.ObjectId, ref: 'User', index: true },
  custom: { type: Boolean, required: true, default: true },
  forms: {
    type: new Schema(
      Object.fromEntries(
        runtimeTypes.ArmorLevel.filter(
          (l): l is Exclude<ArmorLevel, 'Egg'> => l !== 'Egg',
        ).map((level) => [
          level,
          {
            type: [
              {
                name: { type: String, required: true, index: true },
                attacks: [
                  {
                    name: { type: String, required: true, index: true },
                    description: { type: String, required: true, index: true },
                  },
                ],
                description: { type: String, required: true, index: true },
                abilities: [
                  {
                    name: { type: String, required: true, index: true },
                    description: { type: String, required: true, index: true },
                  },
                ],
                image: String,
                other: String,
              },
            ],
          },
        ]),
      ),
      { _id: false },
    ),
  },
});

const CustomDigimonModel: Model<CustomDigimon> =
  mongoose.models.CustomDigimon ||
  model<CustomDigimon>('CustomDigimon', CustomDigimonSchema);

export default CustomDigimonModel;
