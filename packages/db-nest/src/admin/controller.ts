import { Controller, Get, Post, Req, Res } from '@nestjs/common';
import { Request, Response } from 'express';
import { AuditService } from './service';
import { UserService } from '../user/service';
import { Role } from '../app';
import { pick } from 'lodash-es';
import { Roles } from 'src/auth/roles.decorator';

declare module 'Express' {
  export interface Request {
    user: any;
  }
}

@Controller({
  path: 'admin',
  version: '1',
})
export class AdminController {
  constructor(private readonly auditService: AuditService, private readonly userService: UserService) {}

  @Roles(Role.Staff)
  @Get('get/user/:id')
  async fetchUser(@Req() req: Request, @Res() res: Response) {
    const user = await this.userService.findOne(req.params.id);
    if (!user)
      return res.status(404).json({
        title: 'No User Found',
        err: {
          message: 'User Not Found.',
        },
      });
    const { password: _password, ...userData } = user;
    return res.status(200).json({
      message: 'User found.',
      user: userData,
    });
  }

  @Roles(Role.Staff)
  @Post('update/user/:id')
  async updateMember(@Req() req: Request, @Res() res: Response) {
    const user = await this.userService.findOne(req.params.id);
    const updated = req.body;
    const staff = req.user;

    if (!user)
      return res.status(404).json({
        title: 'No User Found',
        err: {
          message: 'User Not Found.',
        },
      });

    if (user.role === Role.Root || Role[staff.role as never] < Role[user.role])
      return res.status(400).json({
        title: 'Unauthorized',
        message: `${user.role === Role.Root ? 'Root User cannot be changed through the Admin CP.' : 'You cannot modify this user.'}`,
      });

    const { password: _password, updated: _updated, ...userData } = updated;
    Object.assign(user, userData);
    await user.save();

    await this.auditService.create({
      member: staff.name,
      action: 'Edited Member',
      other: user.name,
    });

    return res.status(200).json({
      message: 'Updated successfully.',
      obj: pick(user, ['name', 'email', 'role']),
    });
  }

  @Roles(Role.Staff)
  @Get('fetch/audits')
  async fetchAudits(@Req() req: Request, @Res() res: Response) {
    const audits = await this.auditService.findAll();
    return res.status(200).json({
      message: 'Audits fetched.',
      audits,
    });
  }
}
