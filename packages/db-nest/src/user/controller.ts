import { Controller, Get, Post, Req, Res, UseGuards } from '@nestjs/common';
import { Request, Response } from 'express';
import 'express';
import { UserService } from './service';
import { AuditService } from '../admin/service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

declare module 'Express' {
  export interface Request {
    user: any;
  }
}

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
    if (!req.user) return res.status(401).json({ message: 'Unauthorized.' });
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
}

/**
export const findOne = (_req: Request, _res: Response) => ({});

export const deleteUser = (_req: Request, _res: Response) => ({});

export const changeUsername = async (_req: Request, _res: Response) => ({});
 */
