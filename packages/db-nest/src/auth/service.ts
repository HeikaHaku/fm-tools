import { Injectable } from '@nestjs/common';
import { UserService } from '../user/service';
import { User } from '../user/schema';
import { Role } from '../app';
import { compare } from 'bcryptjs';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(private readonly userService: UserService, private jwtService: JwtService) {}

  async validateUser(username: string, password: string) {
    const user = await this.userService.findOne(username);
    if (user && (await compare(password, user.password))) {
      const { password: _password, ...result } = user;
      return result;
    }
    return null;
  }

  async validateStaff(id: string, staff: User) {
    const user = await this.userService.findOne(id);
    if (!user || (Role[user.role] as never) < Role.Staff || (Role[staff.role] as never) < Role.Staff) return null;
    const { password: _password, ...result } = user;
    return result;
  }

  async login(user: any) {
    const payload = { username: user.username, sub: user._id, role: user.role, email: user.email, updated: user.updated };
    return { access_token: this.jwtService.sign(payload) };
  }
}
/**
 *       {
        _id: this._id,
        name: this.name,
        email: this.email,
        role: this.role || '',
        updated: this.updated,
      },
      secret,
      {
        expiresIn: '7d',
      },
 */

/**
 *     const staff: User = JSON.parse(req.params['userData']);
    const user = await this.userService.findOne({ _id: staff.id });

    if (!user || (staff.name !== user.name && ((Role[user.role] as never) < Role.Staff || (Role[staff.role] as never) < Role.Staff)))
      return res.status(401).json({
        title: 'Unauthorized Access.',
        message: 'Authorization failed.',
      });

    req.params['staff'] = JSON.stringify(user);
    next();
 */
