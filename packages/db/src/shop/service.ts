import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Inventory, Item, Shop } from './schema';

/**
 * Shop Service
 */
@Injectable()
export class ShopService {
  /**
   * Constructor
   * @param shopModel
   */
  constructor(@InjectModel('Shop') private shopModel: Model<Shop>) {}

  /**
   * Find a single shop by name or id.
   * @param query
   * @returns
   */
  async findOne(query: string) {
    return this.shopModel.findOne({ $or: [{ id: query }, { name: query }] }).exec();
  }

  /**
   * Finds all shops.
   * @returns
   */
  async findAll() {
    return this.shopModel.find().exec();
  }

  /**
   * Creats a shop and adds it to the database.
   * @param shop
   * @returns
   */
  async create(shop: Partial<Shop>) {
    return this.shopModel.create(shop);
  }

  /**
   * Updates a shop.
   * @param query
   * @param shop
   * @returns
   */
  async update(query: string, shop: Partial<Shop>) {
    return this.shopModel.findOneAndUpdate({ $or: [{ id: query }, { name: query }] }, shop, { new: true }).exec();
  }

  /**
   * Deletes a shop.
   * @param query
   * @returns
   */
  async delete(query: string) {
    return this.shopModel.findOneAndDelete({ $or: [{ id: query }, { name: query }] }).exec();
  }

  /**
   * Uploads a shop from a json file.
   * @param shop
   * @returns
   */
  async upload(shop: Partial<Shop>) {
    return this.shopModel.findOneAndUpdate({ name: shop.name }, shop, { upsert: true, new: true }).exec();
  }
}

/**
 * Inventory Service
 */
@Injectable()
export class InventoryService {
  /**
   * Constructor
   * @param shopService
   */
  constructor(private readonly shopService: ShopService) {}

  /**
   * Finds a category from a given shop.
   * @param shopName
   * @param category
   * @returns
   */
  async findCategory(shopName: string, category: string) {
    const shop = await this.shopService.findOne(shopName);
    if (!shop) return null;
    return shop.inventory.find((item) => item.category === category);
  }

  /**
   * Finds or creates a category in a given shop.
   * @param shopName
   * @param categoryName
   * @returns
   */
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

  /**
   * Updates a category.
   * @param shopName
   * @param categoryName
   * @param category
   * @returns
   */
  async updateCategory(shopName: string, categoryName: string, category: Partial<Inventory>) {
    const categoryToUpdate = (await this.findCategory(shopName, categoryName)) as Inventory & Types.Subdocument;
    if (!categoryToUpdate) return null;
    categoryToUpdate.set(category);
    await categoryToUpdate.ownerDocument().save();
    return categoryToUpdate;
  }

  /**
   * Deletes a category.
   * @param shopName
   * @param categoryName
   * @returns
   */
  async deleteCategory(shopName: string, categoryName: string) {
    const categoryToDelete = (await this.findCategory(shopName, categoryName)) as Inventory & Types.Subdocument;
    if (!categoryToDelete) return null;
    categoryToDelete.remove();
    await categoryToDelete.ownerDocument().save();
    return categoryToDelete;
  }

  /**
   * Finds a single item from a given category in a given shop.
   * @param shopName
   * @param categoryName
   * @param itemName
   * @returns
   */
  async findItem(shopName: string, categoryName: string, itemName: string) {
    const category = await this.findCategory(shopName, categoryName);
    if (!category) return null;
    return category.items.find((item) => item.name === itemName);
  }

  /**
   * Finds all items in a given shop.
   * @param shopName
   * @returns
   */
  async findAll(shopName: string) {
    const shop = await this.shopService.findOne(shopName);
    if (!shop) return null;
    return shop.inventory;
  }

  /**
   * Creates a new item in a given category in a given shop.
   * @param shopName
   * @param categoryName
   * @param item
   * @returns
   */
  async createItem(shopName: string, categoryName: string, item: Partial<Item>) {
    const category = (await this.findOrCreateCategory(shopName, categoryName)) as Inventory & Types.Subdocument;
    if (!category) return null;
    const newItem = category.items.create(item);
    category.items.push(newItem);
    await category.ownerDocument().save();
    return newItem;
  }

  /**
   * Updates an item in a given category in a given shop.
   * @param shopName
   * @param categoryName
   * @param itemName
   * @param item
   * @returns
   */
  async updateItem(shopName: string, categoryName: string, itemName: string, item: Partial<Item>) {
    const itemToUpdate = (await this.findItem(shopName, categoryName, itemName)) as Item & Types.Subdocument;
    if (!itemToUpdate) return null;
    itemToUpdate.set(item);
    await itemToUpdate.ownerDocument().save();
    return itemToUpdate;
  }

  /**
   * Deletes an item in a given category in a given shop.
   * @param shopName
   * @param categoryName
   * @param itemName
   * @returns
   */
  async deleteItem(shopName: string, categoryName: string, itemName: string) {
    const itemToDelete = (await this.findItem(shopName, categoryName, itemName)) as Item & Types.Subdocument;
    if (!itemToDelete) return null;
    itemToDelete.remove();
    await itemToDelete.ownerDocument().save();
    return itemToDelete;
  }
}
