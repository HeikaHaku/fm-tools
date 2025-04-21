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
