import mongoose, { type Model, model, Schema } from 'mongoose';

const PLSchema = new Schema<PowerLevel>({
  name: { type: String, required: true, unique: true, index: true },
  value: { type: Number, required: true },
  localized: { type: String, required: true, unique: true, index: true },
});

const PowerLevelModel: Model<PowerLevel> =
  mongoose.models.PowerLevel || model<PowerLevel>('PowerLevel', PLSchema);

export default PowerLevelModel;
