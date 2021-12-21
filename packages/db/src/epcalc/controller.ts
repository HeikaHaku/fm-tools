import { Controller, Delete, Get, Post, Req, Res, UseGuards } from '@nestjs/common';
import { Request, Response } from 'express';
import { Roles } from '../auth/roles.decorator';
import { AuditService } from '../admin/service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PowerLevel } from './schema';
import { FormulaService, PLService } from './service';

/**
 * EP Controller
 */
@Controller({ path: 'epcalc', version: '1' })
export class EPController {
  /**
   * Constructor
   * @param formulaService
   * @param plService
   * @param auditService
   */
  constructor(private formulaService: FormulaService, private plService: PLService, private auditService: AuditService) {}

  /**
   * Finds a formula by name, or returns all formulas.
   * @param req
   * @param res
   * @returns
   */
  @Roles('Staff')
  @UseGuards(JwtAuthGuard)
  @Get('formulas/:name?')
  async findFormula(@Req() req: Request, @Res() res: Response) {
    const { name } = req.params;
    if (name) {
      const formula = await this.formulaService.findOne(name);
      if (!formula) return res.status(404).json({ message: 'Formula not found.' });
      return res.status(200).json({ message: 'Formula Found', formula });
    } else {
      const formulas = await this.formulaService.findAll();
      return res.status(200).json({ message: `Found ${formulas.length} Formulas.`, formulas });
    }
  }

  /**
   * Creates a formula.
   * @param req
   * @param res
   * @returns
   */
  @Roles('Staff')
  @UseGuards(JwtAuthGuard)
  @Post('new/formula')
  async createFormula(@Req() req: Request, @Res() res: Response) {
    const user: any = req.user;
    const { name, formula } = req.body;
    if (!name || !formula) return res.status(400).json({ message: 'Name and Formula are required.' });
    const newFormula = await this.formulaService.create({ name, formula });
    await this.auditService.create({ member: user.name, action: 'Created Formula', other: name });
    return res.status(200).json({ message: 'Formula Created', newFormula });
  }

  /**
   * Updates a formula.
   * @param req
   * @param res
   * @returns
   */
  @Roles('Staff')
  @UseGuards(JwtAuthGuard)
  @Post('update/formula/:name')
  async updateFormula(@Req() req: Request, @Res() res: Response) {
    const user: any = req.user;
    const { name } = req.params;
    const { formula } = req.body;
    if (!name || !formula) return res.status(400).json({ message: 'Name and Formula are required.' });
    const updatedFormula = await this.formulaService.update(name, formula);
    await this.auditService.create({ member: user.name, action: 'Updated Formula', other: name });
    return res.status(200).json({ message: 'Formula Updated', updatedFormula });
  }

  /**
   * Deletes a formula.
   * @param req
   * @param res
   * @returns
   */
  @Roles('Staff')
  @UseGuards(JwtAuthGuard)
  @Delete('delete/formula/:name')
  async deleteFormula(@Req() req: Request, @Res() res: Response) {
    const user: any = req.user;
    const { name } = req.params;
    if (!name) return res.status(400).json({ message: 'Name is required.' });
    const deletedFormula = await this.formulaService.delete(name);
    await this.auditService.create({ member: user.name, action: 'Deleted Formula', other: name });
    return res.status(200).json({ message: 'Formula Deleted', deletedFormula });
  }

  /**
   * Executes a formula with provided data.
   * @param req
   * @param res
   * @returns
   */
  @Post('calculate/:name')
  async calculate(@Req() req: Request, @Res() res: Response) {
    const { name } = req.params;
    const { data } = req.body;
    const formula = await this.formulaService.findOne(name);
    if (!formula) return res.status(404).json({ message: 'Formula not found.' });
    const result = await this.formulaService.evaluate(formula, ...data);
    return res.status(200).json({ message: 'Calculated successfully.', result });
  }

  /**
   * Find a power level by name, or returns all power levels.
   * @param req
   * @param res
   * @returns
   */
  @Get('pls/:name?')
  async findPL(@Req() req: Request, @Res() res: Response) {
    const { name } = req.params;
    if (name) {
      const pl = await this.plService.findOne(name);
      if (!pl) return res.status(404).json({ message: 'Power Level not found.' });
      return res.status(200).json({ message: 'Power Level Found', pl });
    } else {
      const pls = await this.plService.findAll();
      return res.status(200).json({ message: `Found ${pls.length} Power Levels.`, pls });
    }
  }

  /**
   * Creates a power level.
   * @param req
   * @param res
   * @returns
   */
  @Roles('Staff')
  @UseGuards(JwtAuthGuard)
  @Post('new/pl')
  async createPL(@Req() req: Request, @Res() res: Response) {
    const user: any = req.user;
    const { name, value, localized } = req.body;
    if (!name || !value || !localized) return res.status(400).json({ message: 'Name, Value, and Localized are required.' });
    const newPL = await this.plService.create({ name, value, localized });
    await this.auditService.create({ member: user.name, action: 'Created Power Level', other: name });
    return res.status(200).json({ message: 'Power Level Created', newPL });
  }

  /**
   * Updates a power level.
   * @param req
   * @param res
   * @returns
   */
  @Roles('Staff')
  @UseGuards(JwtAuthGuard)
  @Post('update/pl/:name')
  async updatePL(@Req() req: Request, @Res() res: Response) {
    const user: any = req.user;
    const { name } = req.params;
    const { pl }: { pl: PowerLevel } = req.body;
    if (!name || !pl) return res.status(400).json({ message: 'Name and PL are required.' });
    const updatedPL = await this.plService.update(name, pl);
    await this.auditService.create({ member: user.name, action: 'Updated Power Level', other: name });
    return res.status(200).json({ message: 'Power Level Updated', updatedPL });
  }

  /**
   * Delete a power level.
   * @param req
   * @param res
   * @returns
   */
  @Roles('Staff')
  @UseGuards(JwtAuthGuard)
  @Delete('delete/pl/:name')
  async deletePL(@Req() req: Request, @Res() res: Response) {
    const user: any = req.user;
    const { name } = req.params;
    if (!name) return res.status(400).json({ message: 'Name is required.' });
    const deletedPL = await this.plService.delete(name);
    await this.auditService.create({ member: user.name, action: 'Deleted Power Level', other: name });
    return res.status(200).json({ message: 'Power Level Deleted', deletedPL });
  }
}
