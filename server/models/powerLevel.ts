import mongoose, { type Model, models, Schema } from 'mongoose';

const PLSchema = new Schema<PowerLevel>({
  name: { type: String, required: true, unique: true, index: true },
  value: { type: Number, required: true },
  localized: { type: String, required: true, unique: true, index: true },
});

const PowerLevelModel: Model<PowerLevel> =
  models.PowerLevel || mongoose.model<PowerLevel>('PowerLevel', PLSchema);

export default PowerLevelModel;
