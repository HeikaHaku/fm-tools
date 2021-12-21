import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

/**
 * Check if the user has a valid token before allowing access to the route.
 */
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}
