import mongoose, { type Model, models, Schema } from 'mongoose';

const FormulaSchema = new Schema<Formula>({
  formula: { type: String, required: true },
  name: { type: String, required: true, unique: true, index: true },
});

const FormulaModel: Model<Formula> =
  models.Formula || mongoose.model<Formula>('Formula', FormulaSchema);

export default FormulaModel;
