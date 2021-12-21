import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

/**
 * Check if the user is authenticated before allowing access to the route.
 */
@Injectable()
export class LocalAuthGuard extends AuthGuard('local') {}
