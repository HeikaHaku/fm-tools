import { Role } from '../app';
import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from './roles.decorator';

/**
 * Roles Route Guard
 */
@Injectable()
export class RolesGuard implements CanActivate {
  /**
   * Create a new instance of the RolesGuard.
   * @param reflector
   */
  constructor(private reflector: Reflector) {}

  /**
   * Check if the route can be accessed.
   * (If the route has the @Roles decorator, check if the user has the required roles.)
   * @param context
   * @returns
   */
  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<Role[]>(ROLES_KEY, [context.getHandler(), context.getClass()]);
    if (!requiredRoles) return true;

    const { user } = context.switchToHttp().getRequest();
    return requiredRoles.some((role) => user.role >= Role[role]);
  }
}
