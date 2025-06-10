import type { ZodType } from 'zod/v4';

export const email = z.email({ error: 'Must be a valid email' });

export const username = z
  .string()
  .min(3, 'Username is required')
  .regex(/^[^\s]+$/, { error: 'Username cannot contain spaces' })
  .regex(/^[^@]+$/, { error: "Username cannot contain '@'" })
  .regex(/^[a-zA-Z0-9._\-+]+$/, {
    error:
      'Username can only contain letters, numbers, underscores, dashes, dots, and pluses',
  });

export const emailOrUsername = z
  .string()
  .min(3, { error: 'Email or username is required' })
  .check(({ value, issues }) => {
    const schema = value.includes('@') ? email : username;
    const result = schema.safeParse(value);

    if (!result.success) {
      issues.push({
        code: 'custom',
        message: result.error.message,
        input: value,
      });
    }
  });

export const avatar = z.url();
export const imageLink = z.url().or(z.literal('')); // Allow empty string for no image

export const withId = z.object({ _id: z.string() });

export const discount = z.object({
  name: z.string(),
  shop: z.string(),
}) satisfies ZodType<Discount>;

export const charName = z.object({
  first: z.string(),
  last: z.string().optional(),
}) satisfies ZodType<CharName>;

export const charClass = z.object({
  class: z.string(),
  subclass: z.string().optional(),
}) satisfies ZodType<CharClass>;

export const veteran = z
  .object({
    value: z.literal(true),
    from: z.enum(runtimeTypes.Board),
  })
  .or(
    z.object({
      value: z.literal(false),
    }),
  ) satisfies ZodType<Veteran>;

function getLines<T>(value: T) {
  return Object.fromEntries(
    runtimeTypes.SelectableLevel.map((l) => [l, value]),
  ) as { [key in SelectableLevel]: T };
}

export const line = z.object(
  getLines(z.array(z.string()).optional()),
) satisfies ZodType<Line>;

export const rpgCharacter = z.object({
  name: charName,
  gender: z.string(),
  classes: z.tuple([charClass, charClass.optional()]),
  line: line.optional(),
  personality: z.string(),
  history: z.string(),
  appearance: z.url().or(z.string()), // Description or image URL
  type: z.enum(runtimeTypes.CharType),
}) satisfies ZodType<RPGCharacter>;

export const human = rpgCharacter.extend({
  type: z.literal('Human'),
  age: z.int().gte(5, 'Age must be at least 5.'),
}) satisfies ZodType<Human>;

export const digimon = rpgCharacter.extend({
  type: z.literal('Digimon'),
  line,
  currentForm: z.string(),
  mainForm: z.string(),
  defining: z.string(),
  custom: z.literal(false).optional(), // Used for type narrowing. Not needed for actual Digimon.
}) satisfies ZodType<Digimon>;

export const customDigimonSingleForm = z.object({
  name: z.string(),
  attacks: z.array(z.object({ name: z.string(), description: z.string() })),
  description: z.string(),
  abilities: z.array(z.object({ name: z.string(), description: z.string() })),
  image: z.url().optional(),
  other: z.string().optional(),
}) satisfies ZodType<CustomDigimonSingleForm>;

export const customDigimonForms = z
  .object(getLines(z.array(customDigimonSingleForm).optional()))
  .partial()
  .refine((data) => Object.values(data).some((forms) => forms.length > 0), {
    error: 'You must set at least one form.',
  }) satisfies ZodType<Partial<CustomDigimonForms>>;

export const inventoryItemSchema = z.object({
  name: z.string(),
  description: z.string().optional(),
  price: z.object({
    base: z.int().nonnegative(),
    adjusted: z.array(
      z.object({
        quantity: z.int().nonnegative(),
        price: z.int().nonnegative(),
      }),
    ),
    currency: z.enum(runtimeTypes.Currency),
  }),
  image: imageLink.optional(),
  type: z.enum(runtimeTypes.ItemType),
  restriction: z.string().optional(),
  limit: z.int().nonnegative().optional(),
  veteran: z.boolean(),
}) satisfies ZodType<InventoryItem>;

export const itemSchema = z.object({
  name: z.string(),
  description: z.string().optional(),
  price: z.int().nonnegative(),
  limit: z.int().nonnegative().optional(),
  image: imageLink.optional(),
  restriction: z.string().optional(),
  type: z.enum(runtimeTypes.ItemType),
  veteran: z.boolean().optional(),
  hidden: z.boolean().optional(),
}) satisfies ZodType<Item>;

export const categorySchema = z.object({
  name: z.string(),
  description: z.string().optional(),
  image: imageLink.optional(),
  items: z.array(itemSchema),
}) satisfies ZodType<Category>;
