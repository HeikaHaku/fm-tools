import { Controller, Delete, Get, Post, Req, Res, UseGuards } from '@nestjs/common';
import { Request, Response } from 'express';
import { Roles } from '../auth/roles.decorator';
import { AuditService } from '../admin/service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ClassService, SubclassService } from './service';

/**
 * CharApp Controller
 */
@Controller({ path: 'charapp', version: '1' })
export class CharAppController {
  constructor(private readonly classService: ClassService, private readonly subclassService: SubclassService, private readonly auditService: AuditService) {}

  /* ---------------Class--------------- */

  /**
   * Find a class by name or all classes.
   * @param req
   * @param res
   * @returns
   */
  @Get('class/:id?')
  async findClass(@Req() req: Request, @Res() res: Response) {
    const { id } = req.params;
    if (id) {
      const cls = await this.classService.findOne(id);
      if (!cls) return res.status(404).json({ message: 'Class not found.' });
      return res.status(200).json({ message: 'Class Found', cls });
    } else {
      const classes = await this.classService.findAll();
      return res.status(200).json({ message: `Found ${classes.length} Classes.`, classes });
    }
  }

  /**
   * Create a class.
   * @param req
   * @param res
   * @returns
   */
  @Post('new/class')
  @Roles('Staff')
  @UseGuards(JwtAuthGuard)
  async createClass(@Req() req: Request, @Res() res: Response) {
    const user = req.user as any;
    const { className } = req.body;
    const newClass = await this.classService.create(className);
    await this.auditService.create({
      member: user.name,
      action: 'Created Class',
      other: className,
    });
    return res.status(200).json({ message: 'Class Created', class: newClass });
  }

  /**
   * Update a class.
   * @param req
   * @param res
   * @returns
   */
  @Post('update/class/:id')
  @Roles('Staff')
  @UseGuards(JwtAuthGuard)
  async updateClass(@Req() req: Request, @Res() res: Response) {
    const user = req.user as any;
    const { id } = req.params;
    const { className } = req.body;
    const cls = await this.classService.update(id, className);
    await this.auditService.create({
      member: user.name,
      action: 'Updated Class',
      other: className,
    });
    return res.status(200).json({ message: 'Class Updated', class: cls });
  }

  /**
   * Delete a class.
   * @param req
   * @param res
   * @returns
   */
  @Delete('delete/class/:id')
  @Roles('Staff')
  @UseGuards(JwtAuthGuard)
  async deleteClass(@Req() req: Request, @Res() res: Response) {
    const user = req.user as any;
    const { id } = req.params;
    const cls = await this.classService.delete(id);
    await this.auditService.create({
      member: user.name,
      action: 'Deleted Class',
      other: id,
    });
    return res.status(200).json({ message: 'Class Deleted', class: cls });
  }

  /* ---------------Subclass--------------- */

  /**
   * Find a subclass by name or all subclasses.
   * @param req
   * @param res
   * @returns
   */
  @Get('subclass/:class/:id?')
  async findSubclass(@Req() req: Request, @Res() res: Response) {
    const { class: className, id } = req.params;
    if (id) {
      const sub = await this.subclassService.findOne(className, id);
      if (!sub) return res.status(404).json({ message: 'Subclass not found.' });
      return res.status(200).json({ message: 'Subclass Found', sub });
    } else {
      const subclasses = await this.subclassService.findAll(className);
      return res.status(200).json({ message: `Found ${subclasses?.length || 0} Subclasses.`, subclasses });
    }
  }

  /**
   * Create a subclass.
   */
  @Post('new/subclass/:class')
  @Roles('Staff')
  @UseGuards(JwtAuthGuard)
  async createSubclass(@Req() req: Request, @Res() res: Response) {
    const user = req.user as any;
    const { class: className, name } = req.body;
    const newSubclass = await this.subclassService.create(className, name);
    await this.auditService.create({
      member: user.name,
      action: 'Created Subclass',
      other: name,
    });
    return res.status(200).json({ message: 'Subclass Created', subclass: newSubclass });
  }

  /**
   * Update a subclass.
   * @param req
   * @param res
   * @returns
   */
  @Post('update/subclass/:class/:id')
  @Roles('Staff')
  @UseGuards(JwtAuthGuard)
  async updateSubclass(@Req() req: Request, @Res() res: Response) {
    const user = req.user as any;
    const { class: className, id } = req.params;
    const { name } = req.body;
    const sub = await this.subclassService.update(className, id, name);
    await this.auditService.create({
      member: user.name,
      action: 'Updated Subclass',
      other: name,
    });
    return res.status(200).json({ message: 'Subclass Updated', subclass: sub });
  }

  /**
   * Delete a subclass.
   * @param req
   * @param res
   * @returns
   */
  @Delete('delete/subclass/:class/:id')
  @Roles('Staff')
  @UseGuards(JwtAuthGuard)
  async deleteSubclass(@Req() req: Request, @Res() res: Response) {
    const user = req.user as any;
    const { class: className, id } = req.params;
    const sub = await this.subclassService.delete(className, id);
    await this.auditService.create({
      member: user.name,
      action: 'Deleted Subclass',
      other: id,
    });
    return res.status(200).json({ message: 'Subclass Deleted', subclass: sub });
  }
}
