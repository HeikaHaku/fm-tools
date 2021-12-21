import { Controller, Delete, Get, Post, Req, Res, UseGuards } from '@nestjs/common';
import { Request, Response } from 'express';
import { Roles } from '../auth/roles.decorator';
import { AuditService } from '../admin/service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { UserService } from '../user/service';

/**
 * Stats Controller
 */
@Controller({ path: 'stats', version: '1' })
export class StatsController {
  constructor(private readonly userService: UserService) {}

  /**
   * Get Wealthiest Members
   * @param req
   * @param res
   * @returns
   */
  @Get('wealthiest/:type?/:amount?')
  async findWealthiestByTypeAndAmount(@Req() req: Request, @Res() res: Response) {
    const { type, amount } = req.params;
    const users = await this.userService.findAll();
    if (type) {
      const sorted = users.sort((a: any, b: any) => b.currencies[type] - a.currencies[type]);
      return res.status(200).json({ message: 'Wealthiest Users', wealthiest: sorted.slice(0, parseInt(amount || '10')) });
    } else {
      const bits = users.sort((a, b) => b.currencies.Bits - a.currencies.Bits);
      const tokens = users.sort((a, b) => b.currencies.Digitokens - a.currencies.Digitokens);
      return res.status(200).json({ message: 'Wealthiest Users', wealthiest: { bits, tokens } });
    }
  }

  /**
   * Get Most Popular Items
   * @param req
   * @param res
   * @returns
   */
  @Get('items')
  async mostPopularItems(@Req() req: Request, @Res() res: Response) {
    const users = await this.userService.findAll();
    const count = users.reduce(
      (items, user) =>
        user.characters.reduce((prev, curr) => {
          curr.inventory.forEach((item) => {
            if (item.name === 'Energy Point') return;
            if (prev[item.name]) {
              prev[item.name] += item.price.adjusted.reduce((a, b) => a + b.quantity, 0);
            } else prev[item.name] = item.price.adjusted.reduce((a, b) => a + b.quantity, 0);
          });
          return prev;
        }, items),
      {} as Record<string, any>,
    );
    return res.status(200).json({ message: 'Most Popular Items', items: Object.keys(count).map((key) => ({ name: key, count: count[key] })) });
  }

  /**
   * Get Member List
   * @param req
   * @param res
   * @returns
   */
  @Get('members')
  async findMembers(@Req() req: Request, @Res() res: Response) {
    const users = await this.userService.findAll();
    return res.status(200).json({ message: 'Members', members: users.map((user) => delete (user as any).password) });
  }

  /**
   * Get Staff List
   * @param req
   * @param res
   * @returns
   */
  @Get('staff')
  async findStaff(@Req() req: Request, @Res() res: Response) {
    const users = await this.userService.find({ $or: [{ role: 'Staff' }, { role: 'Admin' }, { role: 'Root' }] });
    return res.status(200).json({ message: 'Staff', staff: users.map((user) => delete (user as any).password) });
  }
}
