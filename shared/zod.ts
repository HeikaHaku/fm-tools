import type { WebAuthnUser } from '#auth-utils';
import type { ZodType } from 'zod';
import { email, emailOrUsername, username } from './zod-helpers';

export const webauthnSchema = z.object({ identity: emailOrUsername });
export const webauthnLoginSchema = webauthnSchema.extend({
  identity: email,
  username,
});
export const webauthnValidator = z.object({
  userName: email,
  displayName: username,
}) satisfies ZodType<WebAuthnUser>;
