import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Inventory, Item, Shop } from './schema';

@Injectable()
export class ShopService {
  constructor(@InjectModel('Shop') private shopModel: Model<Shop>) {}

  async findOne(id: string) {
    return this.shopModel.findOne({ $or: [{ id }, { name: id }] }).exec();
  }

  async findAll() {
    return this.shopModel.find().exec();
  }

  async create(shop: Partial<Shop>) {
    return this.shopModel.create(shop);
  }

  async update(id: string, shop: Partial<Shop>) {
    return this.shopModel.findOneAndUpdate({ $or: [{ id }, { name: id }] }, shop, { new: true }).exec();
  }

  async delete(id: string) {
    return this.shopModel.findOneAndDelete({ $or: [{ id }, { name: id }] }).exec();
  }

  async upload(shop: Partial<Shop>) {
    return this.shopModel.findOneAndUpdate({ name: shop.name }, shop, { upsert: true, new: true }).exec();
  }
}

@Injectable()
export class InventoryService {
  constructor(private readonly shopService: ShopService) {}

  async findCategory(shopName: string, category: string) {
    const shop = await this.shopService.findOne(shopName);
    if (!shop) return null;
    return shop.inventory.find((item) => item.category === category);
  }

  async findOrCreateCategory(shopName: string, categoryName: string) {
    const shop = await this.shopService.findOne(shopName);
    if (!shop) return null;
    const category = shop.inventory.find((item) => item.category === categoryName);
    if (category) return category;
    const newCategory = shop.inventory.create({
      category: categoryName,
      items: [] as any,
    });
    shop.inventory.push(newCategory);
    await this.shopService.update(shopName, {
      inventory: shop.inventory,
    });
    return newCategory;
  }

  async updateCategory(shopName: string, categoryName: string, category: Partial<Inventory>) {
    const categoryToUpdate = (await this.findCategory(shopName, categoryName)) as Inventory & Types.Subdocument;
    if (!categoryToUpdate) return null;
    categoryToUpdate.set(category);
    await categoryToUpdate.ownerDocument().save();
    return categoryToUpdate;
  }

  async deleteCategory(shopName: string, categoryName: string) {
    const categoryToDelete = (await this.findCategory(shopName, categoryName)) as Inventory & Types.Subdocument;
    if (!categoryToDelete) return null;
    categoryToDelete.remove();
    await categoryToDelete.ownerDocument().save();
    return categoryToDelete;
  }

  async findItem(shopName: string, categoryName: string, itemName: string) {
    const category = await this.findCategory(shopName, categoryName);
    if (!category) return null;
    return category.items.find((item) => item.name === itemName);
  }

  async findAll(shopName: string) {
    const shop = await this.shopService.findOne(shopName);
    if (!shop) return null;
    return shop.inventory;
  }

  async createItem(shopName: string, categoryName: string, item: Partial<Item>) {
    const category = (await this.findOrCreateCategory(shopName, categoryName)) as Inventory & Types.Subdocument;
    if (!category) return null;
    const newItem = category.items.create(item);
    category.items.push(newItem);
    await category.ownerDocument().save();
    return newItem;
  }

  async updateItem(shopName: string, categoryName: string, itemName: string, item: Partial<Item>) {
    const itemToUpdate = (await this.findItem(shopName, categoryName, itemName)) as Item & Types.Subdocument;
    if (!itemToUpdate) return null;
    itemToUpdate.set(item);
    await itemToUpdate.ownerDocument().save();
    return itemToUpdate;
  }

  async deleteItem(shopName: string, categoryName: string, itemName: string) {
    const itemToDelete = (await this.findItem(shopName, categoryName, itemName)) as Item & Types.Subdocument;
    if (!itemToDelete) return null;
    itemToDelete.remove();
    await itemToDelete.ownerDocument().save();
    return itemToDelete;
  }
}
