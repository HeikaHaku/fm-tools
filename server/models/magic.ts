import mongoose, { Schema, type Model, model } from 'mongoose';
import crypto from 'crypto';

export function hashToken(token: string) {
  return crypto.createHash('sha256').update(token).digest('hex');
}

export interface MagicToken {
  token: string;
  email: string;
  createdAt: Date;
  used: boolean;
}

const MagicTokensSchema = new Schema<MagicToken>({
  token: { type: String, required: true, unique: true },
  email: { type: String, required: true },
  createdAt: { type: Date, default: Date.now, index: true, expires: '1h' },
  used: { type: Boolean, default: false },
});

MagicTokensSchema.index({ token: 1, used: 1 });

const MagicTokenModel: Model<MagicToken> =
  mongoose.models.MagicToken ||
  model<MagicToken>('MagicToken', MagicTokensSchema);

export default MagicTokenModel;
