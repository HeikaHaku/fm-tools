import type { WebAuthnUser } from '#auth-utils';
import type { ZodType } from 'zod';
import {
  email,
  emailOrUsername,
  username,
  discount,
  human,
  digimon,
  veteran,
  customDigimonForms,
} from '~~/shared/zod-helpers';

export const webauthnSchema = z.object({ identity: emailOrUsername });
export const webauthnLoginSchema = webauthnSchema.extend({
  identity: email,
  username,
});
// Because this is how the webautn api expects the data to be formatted
export const webauthnValidator = z.object({
  userName: email,
  displayName: username,
}) satisfies ZodType<WebAuthnUser>;

/* ===================== Data Types ======================= */

export const creditSchema = discount.extend({
  priceLimit: z.int(),
}) satisfies ZodType<Credit>;

export const couponSchema = discount.extend({
  discount: z.int(),
}) satisfies ZodType<Coupon>;

export const itemSchema = z.object({
  name: z.string(),
  description: z.string().optional(),
  price: z.int(),
  limit: z.int().optional(),
  image: z.string().optional(),
  restriction: z.string(),
  type: z.enum(runtimeTypes.ItemType),
  veteran: z.boolean().optional(),
  hidden: z.boolean().optional(),
}) satisfies ZodType<Item>;

export const categorySchema = z.object({
  name: z.string(),
  items: z.array(itemSchema),
}) satisfies ZodType<Category>;

export const shopSchema = z.object({
  name: z.string(),
  inventory: z.array(categorySchema),
  visibility: z.string().optional(),
  currency: z.enum(runtimeTypes.Currency),
  image: z.string().optional(),
  hidden: z.boolean().optional(),
}) satisfies ZodType<Shop>;

export const formulaSchema = z.object({
  formula: z.string(),
  name: z.string(),
}) satisfies ZodType<Formula>;

export const powerLevelSchema = z.object({
  name: z.string(),
  value: z.int(),
  localized: z.string(),
}) satisfies ZodType<PowerLevel>;

export const inventoryItemSchema = z.object({
  name: z.string(),
  description: z.string().optional(),
  price: z.object({
    base: z.int(),
    adjusted: z.array(
      z.object({
        quantity: z.int(),
        price: z.int(),
      }),
    ),
    currency: z.enum(runtimeTypes.Currency),
  }),
  image: z.string().optional(),
  type: z.enum(runtimeTypes.ItemType),
  restriction: z.string().optional(),
  limit: z.int().optional(),
  veteran: z.boolean(),
}) satisfies ZodType<InventoryItem>;

export const subclassSchema = z.object({
  name: z.string(),
  description: z.string(),
  hidden: z.boolean(),
}) satisfies ZodType<CharacterSubclass>;

export const classSchema = z.object({
  name: z.string(),
  type: z.enum(runtimeTypes.CharType),
  description: z.string(),
  hidden: z.boolean(),
  subclasses: z.array(subclassSchema),
}) satisfies ZodType<CharacterClass>;

export const partnerSchema = human.or(digimon) satisfies ZodType<Partner>;

export const characterSchema = human.or(digimon).and(
  z.object({
    partners: z.array(partnerSchema),
    inventory: z.array(inventoryItemSchema),
    ep: z.int(),
    veteran,
    credits: z.array(creditSchema),
    coupons: z.array(couponSchema),
  }),
) satisfies ZodType<Character>;

export const userSchema = z.object({
  name: z.string(),
  email: email,
  role: z.enum(runtimeTypes.RoleType),
  characters: z.array(characterSchema),
  currencies: z.record(z.enum(runtimeTypes.Currency), z.int()),
}) satisfies ZodType<User>;

export const customDigimonSchema = digimon.pick({ type: true }).extend({
  custom: z.literal(true),
  forms: customDigimonForms,
}) satisfies ZodType<CustomDigimon>;

export const configSettingSchema = z.object({
  name: z.string(),
  display: z.string(),
  value: z.string(),
  description: z.string().optional(),
}) satisfies ZodType<ConfigSetting>;
