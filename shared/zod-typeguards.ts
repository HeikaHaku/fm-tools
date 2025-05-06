import { characterSchema } from './zod';
import { customDigimonSingleForm } from './zod-helpers';

export function isCharacter(character: unknown): character is Character {
  return characterSchema.safeParse(character).success;
}

export function isCustomDigimonForm(
  character: unknown,
): character is CustomDigimonSingleForm {
  return customDigimonSingleForm.safeParse(character).success;
}
