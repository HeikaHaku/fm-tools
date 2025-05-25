import { characterSchema } from './zod';
import { customDigimonSingleForm, avatar } from './zod-helpers';

type Avatar = string;

export function isCharacter(character: unknown): character is Character {
  return characterSchema.safeParse(character).success;
}

export function isCustomDigimonForm(
  character: unknown,
): character is CustomDigimonSingleForm {
  return customDigimonSingleForm.safeParse(character).success;
}

export function isAvatar(appearance: string): appearance is Avatar {
  return avatar.safeParse(appearance).success;
}
