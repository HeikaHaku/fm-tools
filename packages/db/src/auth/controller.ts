import { Controller, Req, Res, Post, UseGuards } from '@nestjs/common';
import { Request, Response } from 'express';
import { LocalAuthGuard } from './local-auth.guard';
import { AuthService } from './service';
import { UserService } from '../user/service';
import { AuditService } from '../admin/service';
import { MailerService } from '@nestjs-modules/mailer';
import { VerifyTokenGuard } from './verify-token.guard';
import { JwtAuthGuard } from './jwt-auth.guard';

/**
 * Auth Controller
 */
@Controller({ path: 'auth', version: '1' })
export class AuthController {
  /**
   * Constructor
   * @param authService
   * @param userService
   * @param auditService
   * @param mailer
   */
  constructor(private authService: AuthService, private userService: UserService, private auditService: AuditService, private readonly mailer: MailerService) {}

  /**
   * Register a new user
   * @param req
   * @param res
   * @returns
   */
  @Post('register')
  async register(@Req() req: Request, @Res() res: Response) {
    const user = req.body;
    const existing = await this.userService.findOne(user.name);
    if (existing)
      return res.status(400).json({
        title: 'User Already Exists.',
        err: {
          message: 'Username is taken.',
        },
      });
    const newUser = await this.userService.create(user);
    await this.auditService.create({
      member: newUser.name,
      action: 'Registered',
    });
    return res.status(200).json({
      message: 'Registration Successful',
      user: newUser,
      token: await this.authService.login(user),
    });
  }

  /**
   * Login a user and generate a token
   * @param req
   * @returns
   */
  @UseGuards(LocalAuthGuard)
  @Post('login')
  async login(@Req() req: Request) {
    return this.authService.login(req.user);
  }

  /**
   * Generate a password reset email
   * @param req
   * @param res
   * @returns
   */
  @Post('reset/password')
  async resetPassword(@Req() req: Request, @Res() res: Response) {
    const user = await this.userService.findOne(req.body.name);
    if (!user)
      return res.status(404).json({
        title: 'No User Found',
        err: {
          message: 'User Not Found.',
        },
      });
    const mail = await this.authService.createMail(user.email);

    const resetToken = await this.authService.createResetToken(user, mail);

    const text = `Someone, hopefully you, has requested a Password Reset. 
                  If this was not you, please ignore this message. 
                    
                  To reset your password, click the following link (Note: Link will expire after an hour.): 
                  https://fm.omnious.org/reset/password?username=${user.name}&token=${resetToken}`.replace(/^\s*|\s*$/gm, '');

    const mailOptions = {
      to: user.email,
      subject: 'Password Reset for fm.omnious.org',
      text: text,
    };

    const info = await this.mailer.sendMail(mailOptions);
    if (info) return res.status(201).json({ title: `Message ${info.messageId} Sent`, message: info.response });
  }

  /**
   * Verify the reset token and reset a user's password.
   * @param req
   * @param res
   * @returns
   */
  @UseGuards(VerifyTokenGuard)
  @Post('verify/password/:id')
  async verifyPassword(@Req() req: Request, @Res() res: Response) {
    if (!req.user)
      return res.status(401).json({
        title: 'Unauthorized',
        err: {
          message: 'Unauthorized.',
        },
      });
    const user = await this.userService.findOne((req.user as any)._id);
    if (!user)
      return res.status(404).json({
        title: 'No User Found',
        err: {
          message: 'User Not Found.',
        },
      });
    user.password = req.body.password;
    await user.save();
    await this.authService.deleteMail(user.email);
    await this.auditService.create({
      member: user.name,
      action: 'Reset Password',
    });
    return res.status(200).json({
      title: 'Password Reset Successful.',
      message: `Successfully reset password for ${user.name}, please log in.`,
    });
  }

  /**
   * Change a user's password without a reset token.
   * @param req
   * @param res
   * @returns
   */
  @UseGuards(JwtAuthGuard)
  @Post('change/password')
  async changePassword(@Req() req: Request, @Res() res: Response) {
    if (!req.user)
      return res.status(401).json({
        title: 'Unauthorized',
        err: {
          message: 'Unauthorized.',
        },
      });
    const user = await this.authService.validateUser((req.user as any).name, req.body.oldPassword);
    if (!user)
      return res.status(401).json({
        title: 'Password Incorrect',
        err: {
          message: 'Incorrect Password.',
        },
      });
    const newPassword = await this.userService.update({ _id: user._id, password: req.body.newPassword });
    if (!newPassword)
      return res.status(500).json({
        title: 'Password Change Failed',
        err: {
          message: 'Password Change Failed.',
        },
      });
    const { password: _password, ...userData } = newPassword;
    await this.auditService.create({
      member: user.name,
      action: 'Changed Password',
    });
    return res.status(200).json({
      title: 'Password Changed',
      message: 'Password Changed Successfully.',
      user: userData,
    });
  }

  /**
   * Generate a change email token and send an email to the user.
   * @param req
   * @param res
   * @returns
   */
  @UseGuards(JwtAuthGuard)
  @Post('change/email')
  async changeEmail(@Req() req: Request, @Res() res: Response) {
    if (!req.user)
      return res.status(401).json({
        title: 'Unauthorized',
        err: {
          message: 'Unauthorized.',
        },
      });
    const user = await this.authService.validateUser((req.user as any).name, req.body.oldPassword);
    if (!user)
      return res.status(401).json({
        title: 'Password Incorrect',
        err: {
          message: 'Incorrect Password.',
        },
      });

    const mail = await this.authService.createMail(user.email);

    const resetToken = await this.authService.createResetToken(user, mail, req.body.new_email);

    const text = `Someone, hopefully you, has requested a change of Email to ${req.body.new_email}. 
      If this was not you, or if you do not recognize this email, please ignore this message or click the link at the bottom to change your password. 
        
      To confirm your change of email, click the following link: (Note: Link will expire after an hour.) 
      https://fm.omnious.org/change/email?username=${user.name}&token=${resetToken}
      
      If you did not request this change, you may click here instead to change your password: (Note: this link will also expire in an hour.)
      https://fm.omnious.org/reset/password?username=${user.name}&token=${resetToken}
      `.replace(/^\s*|\s*$/gm, '');

    const mailOptions = {
      to: user.email,
      subject: 'Email Change for fm.omnious.org',
      text: text,
    };

    const info = await this.mailer.sendMail(mailOptions);
    if (info) return res.status(201).json({ title: `Message ${info.messageId} Sent`, message: info.response });
  }

  /**
   * Verify the change email token and change a user's email.
   * @param req
   * @param res
   * @returns
   */
  @UseGuards(JwtAuthGuard, VerifyTokenGuard)
  @Post('verify/email')
  async verifyEmail(@Req() req: Request, @Res() res: Response) {
    if (!req.user)
      return res.status(401).json({
        title: 'Unauthorized',
        err: {
          message: 'Unauthorized.',
        },
      });
    const user = await this.userService.findOne((req.user as any)._id);
    if (!user)
      return res.status(404).json({
        title: 'No User Found',
        err: {
          message: 'User Not Found.',
        },
      });
    const oldEmail = user.email;
    user.email = req.body.decoded.new_email;
    await user.save();
    await this.authService.deleteMail(oldEmail);
    await this.auditService.create({
      member: user.name,
      action: 'Changed Email',
    });
    return res.status(200).json({
      title: 'Email Change Successful.',
      message: `Successfully changed Email for ${user.name} to ${user.email}.`,
    });
  }
}
