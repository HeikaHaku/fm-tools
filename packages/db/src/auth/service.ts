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

/**
 * Auth Service
 */
@Injectable()
export class AuthService {
  /**
   * Creates a new AuthService.
   * @param userService
   * @param jwtService
   * @param config
   * @param mailModel
   */
  constructor(
    private readonly userService: UserService,
    private jwtService: JwtService,
    private config: ConfigService,
    @InjectModel('Mail') private readonly mailModel: Model<Mail>,
  ) {}

  /**
   * Validates a user's credentials.
   * @param username
   * @param password
   * @returns
   */
  async validateUser(username: string, password: string) {
    const user = await this.userService.findOne(username);
    if (user && (await compare(password, user.password))) {
      const { password: _password, ...result } = user;
      return result;
    }
    return null;
  }

  /**
   * Verify that a given user has Staff permissions or higher.
   * @param id
   * @param staff
   * @returns
   */
  async validateStaff(id: string, staff: User) {
    const user = await this.userService.findOne(id);
    if (!user || (Role[user.role] as never) < Role.Staff || (Role[staff.role] as never) < Role.Staff) return null;
    const { password: _password, ...result } = user;
    return result;
  }

  /**
   * Login a user and generate a token.
   * @param user
   * @returns
   */
  async login(user: any) {
    const payload = { username: user.username, sub: user._id, role: user.role, email: user.email, updated: user.updated };
    return { access_token: this.jwtService.sign(payload) };
  }

  /**
   * Create a Reset Token for a user to reset their email or password.
   * @param user
   * @param mail
   * @param new_email
   * @returns
   */
  async createResetToken(user: any, mail: any, new_email?: string) {
    const payload = Object.assign({}, { sub: user._id, updated: user.updated, username: user.username, email: user.email }, new_email ? { new_email } : {});
    const secret = Buffer.from(`${user._id.toString()}-${this.config.get('secret')}-${user.password}-${mail.created}`, 'base64');
    return await this.jwtService.signAsync(payload, { secret: secret, expiresIn: '1h' });
  }

  /**
   * Verify a reset token is valid.
   * @param token
   * @param user
   * @returns
   */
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

  /**
   * Register that an email was sent.
   * @param to
   * @returns
   */
  async createMail(to: string) {
    return await this.mailModel.create({ to });
  }

  /**
   * Check if a reset token has expired.
   * @param to
   * @returns
   */
  async findMail(to: string) {
    const mail = await this.mailModel.find({ to }).sort({ created: -1 }).limit(1);
    if (mail) return mail[0];
    return null;
  }

  /**
   * Invalidate all reset tokens for a user.
   * @param to
   * @returns
   */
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
