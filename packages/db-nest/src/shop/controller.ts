import { Controller, Delete, Get, Post, Req, Res, UseGuards } from '@nestjs/common';
import { Request, Response } from 'express';
import { Roles } from '../auth/roles.decorator';
import { AuditService } from '../admin/service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Shop, Inventory, Item } from './schema';
import { ShopService, InventoryService } from './service';

@Controller({ path: 'shops', version: '1' })
export class ShopController {
  constructor(private readonly shopService: ShopService, private readonly auditService: AuditService) {}

  /* ---------------Shop--------------- */

  @Get('shop/:id?')
  async findShop(@Req() req: Request, @Res() res: Response) {
    const { id } = req.params;
    if (id) {
      const shop = await this.shopService.findOne(id);
      if (!shop) return res.status(404).json({ message: 'Shop not found.' });
      return res.status(200).json({ message: 'Shop Found', shop });
    } else {
      const shops = await this.shopService.findAll();
      return res.status(200).json({ message: `Found ${shops.length} Shops.`, shops });
    }
  }

  @Post('new')
  @Roles('Staff')
  @UseGuards(JwtAuthGuard)
  async createShop(@Req() req: Request, @Res() res: Response) {
    const user = req.user as any;
    const { shop } = req.body;
    const newShop = await this.shopService.create(shop);
    await this.auditService.create({
      member: user.name,
      action: 'Created Shop',
      other: shop.name,
    });
    return res.status(200).json({ message: 'Shop Created', shop: newShop });
  }

  @Post('update/:id')
  @Roles('Staff')
  @UseGuards(JwtAuthGuard)
  async updateShop(@Req() req: Request, @Res() res: Response) {
    const user = req.user as any;
    const { id } = req.params;
    const { shop } = req.body;
    const updatedShop = await this.shopService.update(id, shop);
    await this.auditService.create({
      member: user.name,
      action: 'Updated Shop',
      other: shop.name,
    });
    return res.status(200).json({ message: 'Shop Updated', shop: updatedShop });
  }

  @Delete('delete/:id')
  @Roles('Staff')
  @UseGuards(JwtAuthGuard)
  async deleteShop(@Req() req: Request, @Res() res: Response) {
    const user = req.user as any;
    const { id } = req.params;
    const shop = await this.shopService.delete(id);
    await this.auditService.create({
      member: user.name,
      action: 'Deleted Shop',
      other: shop?.name,
    });
    return res.status(200).json({ message: 'Shop Deleted', shop });
  }

  @Post('upload')
  @Roles('Staff')
  @UseGuards(JwtAuthGuard)
  async uploadShop(@Req() req: Request, @Res() res: Response) {
    const user = req.user as any;
    const names: string[] = [];
    for (const shop of req.body) {
      const newShop = await this.shopService.upload(shop);
      await this.auditService.create({
        member: user.name,
        action: 'Created Shop',
        other: newShop.name,
      });
      names.push(newShop.name);
    }
    return res.status(200).json({ message: 'Shops Uploaded', shops: names });
  }
}

@Controller({ path: 'shops/items', version: '1' })
export class ItemController {
  constructor(private readonly inventoryService: InventoryService, private readonly auditService: AuditService) {}

  /* ---------------Item--------------- */

  @Post('new/:shopName/:categoryName?')
  @Roles('Staff')
  @UseGuards(JwtAuthGuard)
  async createItem(@Req() req: Request, @Res() res: Response) {
    const user = req.user as any;
    const { shopName, categoryName } = req.params;
    const { item } = req.body;
    const newItem = await this.inventoryService.createItem(shopName, categoryName || 'Uncategorized', item);
    await this.auditService.create({
      member: user.name,
      action: 'Created Item',
      other: item.name,
    });
    return res.status(200).json({ message: 'Item Created', item: newItem });
  }

  @Post('update/:shopName/:categoryName?/:itemName')
  @Roles('Staff')
  @UseGuards(JwtAuthGuard)
  async updateItem(@Req() req: Request, @Res() res: Response) {
    const user = req.user as any;
    const { shopName, categoryName, itemName } = req.params;
    const { item } = req.body;
    const updatedItem = await this.inventoryService.updateItem(shopName, categoryName || 'Uncategorized', itemName, item);
    await this.auditService.create({
      member: user.name,
      action: 'Updated Item',
      other: item.name,
    });
    return res.status(200).json({ message: 'Item Updated', item: updatedItem });
  }

  @Delete('delete/:shopName/:categoryName?/:itemName')
  @Roles('Staff')
  @UseGuards(JwtAuthGuard)
  async deleteItem(@Req() req: Request, @Res() res: Response) {
    const user = req.user as any;
    const { shopName, categoryName, itemName } = req.params;
    const item = await this.inventoryService.deleteItem(shopName, categoryName || 'Uncategorized', itemName);
    await this.auditService.create({
      member: user.name,
      action: 'Deleted Item',
      other: item?.name,
    });
    return res.status(200).json({ message: 'Item Deleted', item });
  }
}
