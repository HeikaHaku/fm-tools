import { SetMetadata } from '@nestjs/common';
import { Role } from '../app';

/**
 * @ignore
 */
export const ROLES_KEY = 'roles';
/**
 * Define the value of the @Roles decorator.
 * @param roles
 * @returns
 */
export const Roles = (...roles: Role[] | string[] | number[]) => SetMetadata(ROLES_KEY, roles);
