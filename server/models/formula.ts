import mongoose, { type Model, model, Schema } from 'mongoose';

const FormulaSchema = new Schema<Formula>({
  formula: { type: String, required: true },
  name: { type: String, required: true, unique: true, index: true },
  testData: { type: [[Schema.Types.Mixed]], required: true, default: [] },
  result: { type: [Schema.Types.Mixed], required: true, default: [] },
});

const FormulaModel: Model<Formula> =
  mongoose.models.Formula || model<Formula>('Formula', FormulaSchema);

export default FormulaModel;
