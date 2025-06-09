import mongoose, { Schema, model, type Model } from 'mongoose';

const ConfigSchema = new Schema<ConfigSetting>({
  name: { type: String, required: true, unique: true, index: true },
  display: { type: String, required: true },
  value: { type: Schema.Types.Mixed, required: true },
  description: String,
  options: Schema.Types.Mixed, // Can be an array of values or a string representing a runtimeTypes key
  inputOptions: Schema.Types.Mixed,
});

const ConfigModel: Model<ConfigSetting> =
  mongoose.models.Config || model('Config', ConfigSchema);

export default ConfigModel;
