import { Controller, Get, Post, Req, Res, UseGuards } from '@nestjs/common';
import { Request, Response } from 'express';
import { UserService } from './service';
import { AuditService } from '../admin/service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller({ path: 'user', version: '1' })
export class UserController {
  constructor(private userService: UserService /* private auditService: AuditService */) {}

  @UseGuards(JwtAuthGuard)
  @Post('update/:id')
  async update(@Req() req: Request, @Res() res: Response) {
    const user = req.body;

    if (user._id !== req.params.id) {
      return res.status(400).json({ message: 'Id does not match.' });
    }

    const existing = await this.userService.findOne(user._id);
    if (!existing) return res.status(404).json({ message: 'User not found.' });

    const { username } = user;
    const updated = await this.userService.update({ username });
    if (!updated) return res.status(400).json({ message: 'User not updated.' });

    const { password: _password, ...userData } = updated;
    return res.status(200).json({
      message: 'Updated successfully.',
      obj: userData,
    });
  }

  @UseGuards(JwtAuthGuard)
  @Get('me')
  async getUserDetails(@Req() req: Request, @Res() res: Response) {
    const user = this.userService.findOne(req.user._id);
    if (!user) return res.status(404).json({ message: 'User not found.' });
    return res.status(200).json({ message: 'User Found', user });
  }

  @UseGuards(JwtAuthGuard)
  @Get('all')
  async findAll(@Req() req: Request, @Res() res: Response) {
    const all_users = await this.userService.findAll();
    const users = [];
    for (const user of all_users) {
      const { password: _password, ...userData } = user;
      users.push(userData);
    }
    return res.status(200).json({
      message: `Found ${users.length} Members.`,
      users,
    });
  }

  /*
  @UseGuards(JwtAuthGuard)
  @Get('find/:id')
  async findOne(@Req() req: Request, @Res() res: Response) {}

  @UseGuards(JwtAuthGuard)
  @Post('delete')
  async delete(@Req() req: Request, @Res() res: Response) {}
  */

  /*
  TODO: Move to AuthController
  @UseGuards(JwtAuthGuard)
  @Post('change/password')
  async changePassword(@Req() req: Request, @Res() res: Response) {
    //const user = req.user;
  }

  @UseGuards(JwtAuthGuard)
  @Post('change/email')
  async changeEmail(@Req() req: Request, @Res() res: Response) {}

  @UseGuards(JwtAuthGuard)
  @Post('verify/email')
  async verifyEmailChange(@Req() req: Request, @Res() res: Response) {}
  */
}

/**
export const findOne = (_req: Request, _res: Response) => ({});

export const deleteUser = (_req: Request, _res: Response) => ({});

export const changePassword = async (req: Request, res: Response) => {
  let user;
  try {
    user = await Users.findByCredentials(JSON.parse(req.params['userData']).name, req.body.password);
  } catch (err) {
    return res.status(409).json({
      title: 'Invalid Password.',
      err: err,
    });
  }

  user.password = req.body.new_password;
  await user.save();
  await new Audit({
    member: user.name,
    action: 'Changed Password',
  }).save();
  delete user.password;
  return res.status(200).json({
    message: 'Password Changed Successfully.',
    user: user,
  });
};

export const changeEmail = async (req: Request, res: Response) => {
  let user;
  try {
    user = await Users.findByCredentials(JSON.parse(req.params['userData']).name, req.body.password);
  } catch (err) {
    return res.status(409).json({
      title: 'Invalid Password.',
      err: err,
    });
  }
  let mail = await Mail.findOne({
    name: user.name,
  });
  if (mail)
    return res.status(500).json({
      title: 'Something went wrong.',
      err: 'Mail could not be created.',
    });
  mail = new Mail({
    name: user.name,
  });
  if (!mail)
    return res.status(500).json({
      title: 'Something went wrong.',
      err: 'Mail could not be created.',
    });
  await mail.save();
  const transporter = nodeMailer.createTransport({
    service: 'Gmail',
    auth: {
      type: 'OAuth2',
      user: process.env.EMAIL,
      clientId: credentials.installed.client_id,
      clientSecret: credentials.installed.client_secret,
      refreshToken: token.refresh_token,
      accessToken: token.access_token,
      expires: token.expiry_date,
    },
  } as any);
  const emailToken = await user.generateAccountToken(mail.created, {
    _id: user._id,
    name: user.name,
    email: user.email,
    new_email: req.body.new_email,
  });
  const text = `Someone, hopefully you, has requested a change of Email to ${req.body.new_email}. 
If this was not you, or if you do not recognize this email, please ignore this message or click the link at the bottom to change your password. 
  
To confirm your change of email, click the following link: (Note: Link will expire after an hour.) 
https://fm.omnious.org/change/email?username=${user.name}&token=${emailToken}

If you did not request this change, you may click here instead to change your password: (Note: this link will also expire in an hour.)
https://fm.omnious.org/reset/password?username=${user.name}&token=${emailToken}
`;
  const mailOptions = {
    to: user.email,
    subject: 'Email Change for fm.omnious.org',
    text: text,
  };

  transporter.sendMail(mailOptions, (err, info) => {
    if (err)
      return res.status(500).json({
        title: 'Something went wrong.',
        err: err,
      });
    return res.status(201).json({
      title: `Message ${info.messageId} Sent`,
      message: info.response,
    });
  });
};

export const verifyEmailChange = async (req: Request, res: Response) => {
  const user = JSON.parse(req.params['user']);
  user.email = JSON.parse(req.params['decoded']).new_email;
  await user.save();
  await Mail.deleteOne({
    name: user.name,
  });
  await new Audit({
    member: user.name,
    action: 'Changed Email',
  }).save();
  return res.status(200).json({
    title: 'Email Change Successful.',
    message: `Successfully changed Email for ${user.name} to ${user.email}.`,
  });
};

export const changeUsername = async (_req: Request, _res: Response) => ({});
 */
