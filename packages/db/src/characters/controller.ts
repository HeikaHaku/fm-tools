import { Controller, Get, Post, Req, Res, UseGuards, Delete } from '@nestjs/common';
import { Request, Response } from 'express';
import { CharacterService, ItemService, PartnerService } from './service';
import { AuditService } from '../admin/service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { User } from '../user/schema';
import { HydratedDocument } from 'mongoose';
import { Character, InventoryItem, Partner } from './schema';

/**
 * Character Controller
 */
@Controller({ path: 'characters', version: '1' })
export class CharacterController {
  /**
   * Constructor
   * @param auditService
   * @param characterService
   * @param partnerService
   * @param itemService
   */
  constructor(
    private readonly auditService: AuditService,
    private readonly characterService: CharacterService,
    private readonly partnerService: PartnerService,
    private readonly itemService: ItemService,
  ) {}

  /* ------------Character------------- */

  /**
   * Fetch one or all of a user's characters.
   * @param req
   * @param res
   * @returns
   */
  @UseGuards(JwtAuthGuard)
  @Get('me/:id?')
  async fetchCharacter(@Req() req: Request, @Res() res: Response) {
    const { id } = req.params;
    const user: HydratedDocument<User> = req.user as any;
    if (id) {
      const character = await this.characterService.findOne(user._id, id);
      if (!character) return res.status(404).json({ message: 'Character not found.' });
      return res.status(200).json({ message: 'Character Found', character });
    } else {
      const characters = await this.characterService.findAll(user._id);
      if (!characters) return res.status(404).json({ message: 'Characters not found.' });
      return res.status(200).json({ message: 'Characters Found', characters });
    }
  }

  /**
   * Create a character.
   * @param req
   * @param res
   * @returns
   */
  @UseGuards(JwtAuthGuard)
  @Post('new')
  async createCharacter(@Req() req: Request, @Res() res: Response) {
    const user = req.user as any;
    const character = req.body as Character;
    const updated = await this.characterService.create(user._id, character);
    if (!updated) return res.status(404).json({ message: 'User not found.' });
    await this.auditService.create({ member: user.name, action: 'Created Character', other: character.name.first });
    return res.status(200).json({ message: 'Character Created', character });
  }

  /**
   * Update a character.
   * @param req
   * @param res
   * @returns
   */
  @UseGuards(JwtAuthGuard)
  @Post('update/:id')
  async updateCharacter(@Req() req: Request, @Res() res: Response) {
    const user = req.user as any;
    const character = req.body as Character;
    const updated = await this.characterService.update(user._id, character._id, character);
    if (!updated) return res.status(404).json({ message: 'User not found.' });
    await this.auditService.create({ member: user.name, action: 'Updated Character', other: character.name.first });
    return res.status(200).json({ message: 'Character Updated', updated });
  }

  /**
   * Delete a character.
   * @param req
   * @param res
   * @returns
   */
  @UseGuards(JwtAuthGuard)
  @Delete('delete/:id')
  async deleteCharacter(@Req() req: Request, @Res() res: Response) {
    const user = req.user as any;
    const { id } = req.params;
    const deleted = await this.characterService.delete(user._id, id);
    if (!deleted) return res.status(404).json({ message: 'User not found.' });
    await this.auditService.create({ member: user.name, action: 'Deleted Character', other: deleted.name.first });
    return res.status(200).json({ message: 'Character Deleted', deleted });
  }

  /* -------------Partner-------------- */

  /**
   * Create a partner.
   * @param req
   * @param res
   * @returns
   */
  @UseGuards(JwtAuthGuard)
  @Post('new/partner/:id')
  async createPartner(@Req() req: Request, @Res() res: Response) {
    const { id } = req.params;
    const user = req.user as any;
    const partner = req.body as Partner;
    const updated = await this.partnerService.create(user._id, id, partner);
    if (!updated) return res.status(404).json({ message: 'User not found.' });
    await this.auditService.create({ member: user.name, action: 'Created Partner', other: partner.name.first });
    return res.status(200).json({ message: 'Partner Created', partner });
  }

  /**
   * Update a partner.
   * @param req
   * @param res
   * @returns
   */
  @UseGuards(JwtAuthGuard)
  @Post('update/partner/:character/:id')
  async updatePartner(@Req() req: Request, @Res() res: Response) {
    const { character, id } = req.params;
    const user = req.user as any;
    const partner = req.body as Partner;
    const updated = await this.partnerService.update(user._id, character, id, partner);
    if (!updated) return res.status(404).json({ message: 'User not found.' });
    await this.auditService.create({ member: user.name, action: 'Updated Partner', other: partner.name.first });
    return res.status(200).json({ message: 'Partner Updated', updated });
  }

  /**
   * Delete a partner.
   * @param req
   * @param res
   * @returns
   */
  @UseGuards(JwtAuthGuard)
  @Delete('delete/partner/:character/:id')
  async deletePartner(@Req() req: Request, @Res() res: Response) {
    const { character, id } = req.params;
    const user = req.user as any;
    const deleted = await this.partnerService.delete(user._id, character, id);
    if (!deleted) return res.status(404).json({ message: 'User not found.' });
    await this.auditService.create({ member: user.name, action: 'Deleted Partner', other: deleted.name.first });
    return res.status(200).json({ message: 'Partner Deleted', deleted });
  }

  /* ---------------Item--------------- */

  /**
   * Buy items for a character.
   * @param req
   * @param res
   * @returns
   */
  @UseGuards(JwtAuthGuard)
  @Post('buy/items/:id')
  async buyItems(@Req() req: Request, @Res() res: Response) {
    const { id } = req.params;
    const user = req.user as any;
    const cart = req.body.cart;
    const updated = await this.itemService.buy(user._id, id, ...cart);
    if (!updated) return res.status(404).json({ message: 'User not found.' });
    await this.auditService.create({ member: user.name, action: 'Bought Items', other: cart.map((i: InventoryItem) => i.name).join(', ') });
    return res.status(200).json({ message: 'Items Bought', cart });
  }

  /**
   * Sell items for a character.
   * @param req
   * @param res
   * @returns
   */
  @UseGuards(JwtAuthGuard)
  @Post('sell/items/:id')
  async sellItems(@Req() req: Request, @Res() res: Response) {
    const { id } = req.params;
    const user = req.user as any;
    const cart = req.body.cart;
    const updated = await this.itemService.sell(user._id, id, ...cart);
    if (!updated) return res.status(404).json({ message: 'User not found.' });
    await this.auditService.create({ member: user.name, action: 'Sold Items', other: cart.map((i: InventoryItem) => i.name).join(', ') });
    return res.status(200).json({ message: 'Item Sold', cart });
  }

  /* --------------Coupon-------------- */
  /* --------------Credit-------------- */
}

/*
router.post('/modify/character/:name/:id', auth, staffAuth, modifyCharacter);

router.post('/modify/partner/:name/:character/:id', auth, staffAuth, modifyPartner);

router.post('/update/inventory/:id', auth, updateInventory);
router.post('/modify/inventory/:name/:id', auth, staffAuth, modifyInventory);
*/

/*

export const modifyCharacter = async (req: Request, res: Response) => {
  const user = await Users.findOne({
    name: req.params['name'],
  });
  if (!user)
    return res.status(404).json({
      title: 'No User Found',
      err: {
        message: 'User Not Found.',
      },
    });
  delete req.body._id;
  const updated = req.body;
  let character = await user.characters.find((character) => character._id.toString() === req.params['id']);
  if (!character)
    return res.status(404).json({
      title: 'No Character Found',
      err: {
        message: 'Character Not Found.',
      },
    });
  character = Object.assign(character, updated);
  await user.save();
  await new Audits({
    member: JSON.parse(req.params['userData']).name,
    action: 'Modified Character',
    other: `Character: ${character?.name.first} - User: ${user.name}`,
  }).save();
  return res.status(200).json({
    message: 'Character updated.',
    character: character,
    user: user,
  });
};

export const updateInventory = (_req: Request, _res: Response) => ({});

export const modifyInventory = (_req: Request, _res: Response) => ({});

export const modifyPartner = async (req: Request, res: Response) => {
  const user = await Users.findOne({
    name: req.params['name'],
  });
  if (!user)
    return res.status(404).json({
      title: 'No User Found',
      err: {
        message: 'User Not Found.',
      },
    });
  delete req.body._id;
  const updated = req.body;
  const character = await user.characters.find((character) => character._id.toString() === req.params['character']);
  if (!character)
    return res.status(404).json({
      title: 'No Character Found',
      err: {
        message: 'Character Not Found.',
      },
    });
  let partner = await character.partners.find((partner) => partner._id.toString() === req.params['id']);
  if (!partner)
    return res.status(404).json({
      title: 'No Partner Found',
      err: {
        message: 'Partner Not Found.',
      },
    });
  partner = Object.assign(partner, updated);
  await user.save();
  await new Audits({
    member: JSON.parse(req.params['userData']).name,
    action: 'Modified Partner',
    other: `Partner: ${partner?.name.first} - Character: ${character.name.first} - User: ${user.name}`,
  }).save();
  return res.status(200).json({
    message: 'Partner modified.',
    partner: partner,
    character: character,
    user: user,
  });
};

export const fetchCoupon = (_req: Request, _res: Response) => ({});

export const newCoupon = (_req: Request, _res: Response) => ({});

export const updateCoupon = (_req: Request, _res: Response) => ({});

export const deleteCoupon = (_req: Request, _res: Response) => ({});

export const fetchCredit = (_req: Request, _res: Response) => ({});

export const newCredit = (_req: Request, _res: Response) => ({});

export const updateCredit = (_req: Request, _res: Response) => ({});

export const deleteCredit = (_req: Request, _res: Response) => ({});

*/
