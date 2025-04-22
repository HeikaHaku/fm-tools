import {
  type Document,
  type Model,
  Schema,
  models,
  model,
  type SchemaDefinitionProperty,
  type Query,
} from 'mongoose';

import { runtimeTypes } from '~/types/runtimeTypes.generated';
import { DateTime } from 'luxon';
import type { WebAuthnCredential } from '#auth-utils';
import { CharacterSchema } from './character';
import leanGetters from 'mongoose-lean-getters';

/**
 * Promotes the first user to Root if eligible.
 *
 * - If user is not promotable, returns original object. (Only care about this for un-saved users.)
 * - If user is promotable and unsaved, returns updated object for caller to save.
 * - If user is promotable and already a document, saves it internally and returns nothing.
 */
export async function checkFirstUser(
  user: UserDocument | (Document & UserDocument),
  save?: boolean,
) {
  const count = await UserModel.countDocuments({}).exec();
  const isPromotable = (count === 1 && 'save' in user) || count === 0;
  if (!isPromotable) return user;

  if (isPromotable) {
    user.role = 'Root';
    if (save && 'save' in user) await user.save();
    else return user;
  }
}

// For adding extra data to the database that we don't need to know about on the front-end.
export type UserDocument = User & {
  oauth?: Record<string, unknown>; // TODO: Type this better once implemented.
  credentials?: WebAuthnCredential[];
};

const UserSchema = new Schema<UserDocument>({
  name: {
    type: String,
    unique: true,
    required: true,
    index: true,
  },
  email: {
    type: String,
    required: true,
  },
  /*
  password: String,
  */
  role: {
    type: String,
    enum: runtimeTypes.RoleType,
    default: 'Member',
    required: true,
  },
  characters: [CharacterSchema],
  currencies: {
    ...runtimeTypes.Currency.reduce(
      (acc, currency) => {
        acc[currency] = {
          type: Number,
          required: true,
          default: 0,
        };
        return acc;
      },
      {} as { [key in Currency]: SchemaDefinitionProperty<number> },
    ),
  },
  updated: {
    type: Date,
    get: (val: Date) => DateTime.fromJSDate(val),
    set: (val: DateTime | Date | number) =>
      typeof val === 'number'
        ? new Date(val)
        : val instanceof DateTime
          ? val.toJSDate()
          : val,
  },
  created: {
    type: Date,
    default: Date.now,
    get: (val: Date) => DateTime.fromJSDate(val),
    set: (val: DateTime | Date | number) =>
      typeof val === 'number'
        ? new Date(val)
        : val instanceof DateTime
          ? val.toJSDate()
          : val,
  },
  oauth: {},
  credentials: [
    {
      id: { type: String, required: true, unique: false },
      publicKey: { type: String, required: true },
      counter: { type: Number, required: true },
      backedUp: { type: Boolean, required: true },
      transports: [{ type: String }],
    },
  ],
});

UserSchema.pre('save', function (next) {
  this.updated = DateTime.now();
  next();
});

UserSchema.pre(
  /^find/,
  function (this: Query<UserDocument, UserDocument>, next) {
    this.populate('characters.coupons.shop', 'name');
    this.populate('characters.credits.shop', 'name');
    next();
  },
);

UserSchema.plugin(leanGetters, { defaultLeanOptions: { getters: true } });

const UserModel: Model<UserDocument> =
  models.User || model<UserDocument>('User', UserSchema);

export default UserModel;
