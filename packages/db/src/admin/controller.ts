import { Controller, Get, Post, Req, Res } from '@nestjs/common';
import { Request, Response } from 'express';
import { AuditService } from './service';
import { UserService } from '../user/service';
import { Role } from '../app';
import { pick } from 'lodash-es';
import { Roles } from '../auth/roles.decorator';
import { User } from '../user/schema';
import { HydratedDocument } from 'mongoose';

/**
 * Admin Controller
 */
@Controller({
  path: 'admin',
  version: '1',
})
export class AdminController {
  /**
   * Constructor
   * @param auditService
   * @param userService
   */
  constructor(private readonly auditService: AuditService, private readonly userService: UserService) {}

  /**
   * Find a user by name or id.
   * @param req
   * @param res
   * @returns
   */
  @Roles('Staff')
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

  /**
   * Update a member.
   * @param req
   * @param res
   * @returns
   */
  @Roles('Staff')
  @Post('update/user/:id')
  async updateMember(@Req() req: Request, @Res() res: Response) {
    const user = await this.userService.findOne(req.params.id);
    const updated = req.body;
    const staff: HydratedDocument<User> = req.user as any;

    if (!user || !staff)
      return res.status(404).json({
        title: 'No User Found',
        err: {
          message: 'User Not Found.',
        },
      });

    if (user.role === 'Root' || Role[staff.role] < Role[user.role])
      return res.status(400).json({
        title: 'Unauthorized',
        message: `${user.role === 'Root' ? 'Root User cannot be changed through the Admin CP.' : 'You cannot modify this user.'}`,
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
      obj: pick(user, ['username', 'email', 'role']),
    });
  }

  /**
   * Fetch all audits.
   * @param req
   * @param res
   * @returns
   */
  @Roles('Staff')
  @Get('fetch/audits')
  async fetchAudits(@Req() req: Request, @Res() res: Response) {
    const audits = await this.auditService.findAll();
    return res.status(200).json({
      message: 'Audits fetched.',
      audits,
    });
  }
}
