import { Controller, Req, Res, Post, UseGuards } from '@nestjs/common';
import { Request, Response } from 'express';
import { LocalAuthGuard } from './local-auth.guard';
import { AuthService } from './service';
import { UserService } from '../user/service';
import { AuditService } from '../admin/service';

@Controller({ path: 'auth', version: '1' })
export class AuthController {
  constructor(private authService: AuthService, private userService: UserService, private auditService: AuditService) {}

  @Post('register')
  async register(@Req() req: Request, @Res() res: Response) {
    const user = req.body;
    const existing = await this.userService.findByUsername(user.username);
    if (existing)
      return res.status(400).json({
        title: 'User Already Exists.',
        err: {
          message: 'Username is taken.',
        },
      });
    const newUser = await this.userService.create(user);
    await this.auditService.create({
      member: newUser.username,
      action: 'Registered',
    });
    return res.status(200).json({
      message: 'Registration Successful',
      user: newUser,
      token: await this.authService.login(user),
    });
  }

  @UseGuards(LocalAuthGuard)
  @Post('login')
  async login(@Req() req: Request) {
    return this.authService.login(req.user);
  }
}
