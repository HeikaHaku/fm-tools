import { SetMetadata } from '@nestjs/common';
import { Role } from '../app';

export const ROLES_KEY = 'roles';
export const Roles = (...roles: Role[] | string[] | number[]) => SetMetadata(ROLES_KEY, roles);
