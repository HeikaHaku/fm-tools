import { Injectable } from '@nestjs/common';
import { UserService } from '../user/service';
import { User } from '../user/schema';
import { Role } from '../app';
import { compare } from 'bcryptjs';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Mail } from './schema';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private jwtService: JwtService,
    private config: ConfigService,
    @InjectModel('Mail') private readonly mailModel: Model<Mail>,
  ) {}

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

  async createResetToken(user: any, mail: any, new_email?: string) {
    const payload = Object.assign({}, { sub: user._id, updated: user.updated, username: user.username, email: user.email }, new_email ? { new_email } : {});
    const secret = Buffer.from(`${user._id.toString()}-${this.config.get('secret')}-${user.password}-${mail.created}`, 'base64');
    return await this.jwtService.signAsync(payload, { secret: secret, expiresIn: '1h' });
  }

  async verifyToken(token: string, user: any) {
    try {
      const mail = await this.findMail(user.email);
      const secret = Buffer.from(`${user._id.toString()}-${this.config.get('secret')}-${user.password}-${mail?.created}`, 'base64');
      const decoded = await this.jwtService.verifyAsync(token, { secret });
      return decoded;
    } catch (err) {
      return null;
    }
  }

  async createMail(to: string) {
    return await this.mailModel.create({ to });
  }

  async findMail(to: string) {
    const mail = await this.mailModel.find({ to }).sort({ created: -1 }).limit(1);
    if (mail) return mail[0];
    return null;
  }

  async deleteMail(to: string): Promise<any> {
    return await this.mailModel.deleteMany({ to });
  }
}

/**
 * userSchema.methods.generateAccountToken = async function (date: Date, data) {
  const secret = Buffer.from(`${this._id.toString()}-${SECRET}-${this.password}-${date}`, 'base64');
  const token = sign(data, secret, { expiresIn: '1h' });

  return token;
};
 */
