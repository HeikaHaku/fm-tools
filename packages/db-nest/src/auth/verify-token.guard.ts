import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { UserService } from '../user/service';
import { AuthService } from './service';

@Injectable()
export class VerifyTokenGuard implements CanActivate {
  constructor(private userService: UserService, private authService: AuthService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const user = await this.userService.findByUsernameOrId(request.params.id);
    if (!user) return false;
    const payload = await this.authService.verifyToken(request.body.token, user);
    const userData = await this.userService.findById(payload.sub);
    if (!userData || user._id !== userData._id) return false;
    if (!request.user) request.user = userData;
    //request.body = payload;
    request.body.decoded = payload;
    return !!payload;
  }
}

/**
 * export const verifyToken = async (req: Request, res: Response, next: NextFunction) => {
  const user = await Users.findOne({ name: req.body.username });
  if (!user)
    return res.status(404).json({
      title: 'No User Found',
      err: {
        message: 'User Not Found.',
      },
    });
  const mail = await Mails.findOne({ name: user.name });
  if (!mail)
    return res.status(404).json({
      title: 'No User Found',
      err: {
        message: 'User Not Found.',
      },
    });
  const secret = Buffer.from(`${user._id.toString()}-${SECRET}-${user.password}-${mail.created}`, 'base64');
  try {
    const decoded = verify(req.body.token, secret) as JwtPayload;
    req.params['decoded'] = JSON.stringify(decoded);
    req.params['user'] = JSON.stringify(user);
    next();
  } catch (err) {
    return res.status(401).json({
      message: 'Authentication Failed.',
      err: err,
    });
  }
};
 */
