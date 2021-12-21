import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { UserService } from '../user/service';

/**
 * @ignore
 */
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private config: ConfigService, private userService: UserService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrPrivateKey: config.get('secret'),
    });
  }

  async validate(payload: any) {
    const user = await this.userService.find({ _id: payload.sub, username: payload.username });
    if (!user) {
      throw new UnauthorizedException();
    }
    return user;
  }
}
