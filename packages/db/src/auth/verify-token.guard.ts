import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { UserService } from '../user/service';
import { AuthService } from './service';

/**
 * @ignore
 */
@Injectable()
export class VerifyTokenGuard implements CanActivate {
  constructor(private userService: UserService, private authService: AuthService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const user = await this.userService.findOne(request.params.id);
    if (!user) return false;
    const payload = await this.authService.verifyToken(request.body.token, user);
    const userData = await this.userService.findOne(payload.sub);
    if (!userData || user._id !== userData._id) return false;
    if (!request.user) request.user = userData;
    //request.body = payload;
    request.body.decoded = payload;
    return !!payload;
  }
}
