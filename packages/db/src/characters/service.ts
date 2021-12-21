import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { HydratedDocument, Model } from 'mongoose';
import type { Character, Partner, Item } from './schema';
import { UserService } from '../user/service';
import { Currency } from '@fm-tools/core';
import { User } from '../user/schema';

/**
 * Character Service
 */
@Injectable()
export class CharacterService {
  /**
   * Constructor
   * @param userService
   */
  constructor(private readonly userService: UserService) {}

  /**
   * Find one or more characters by id.
   * @param user
   * @param id
   * @returns
   */
  async findOne(user: string, id: string) {
    return (await this.userService.findOne(user))?.characters?.id(id);
  }

  /**
   * Find all of a user's characters.
   * @param user
   * @returns
   */
  async findAll(user: string) {
    return (await this.userService.findOne(user))?.characters;
  }

  /**
   * Create a new character.
   * @param query
   * @param character
   * @returns
   */
  async create(query: string, character: Character) {
    const user = await this.userService.findOne(query);
    user?.characters.push(character);
    return user?.save();
  }

  /**
   * Update a character.
   * @param user
   * @param id
   * @param character
   * @returns
   */
  async update(user: string, id: string, character: Character) {
    const char = await this.findOne(user, id);
    if (!char) return null;
    char?.set(character);
    char?.ownerDocument().save();
    return char;
  }

  /**
   * Delete a character.
   * @param user
   * @param id
   * @returns
   */
  async delete(user: string, id: string) {
    const char = await this.findOne(user, id);
    if (!char) return null;
    char?.remove();
    char?.ownerDocument().save();
    return char;
  }
}

/**
 * Partner Service
 */
@Injectable()
export class PartnerService {
  /**
   * Constructor
   * @param characterService
   */
  constructor(private readonly characterService: CharacterService) {}

  /**
   * Find one or more partners by id.
   * @param user
   * @param character
   * @param id
   * @returns
   */
  async findOne(user: string, character: string, id: string) {
    return await (await this.characterService.findOne(user, character))?.partners?.id(id);
  }

  /**
   * Find all of a character's partners.
   * @param user
   * @param character
   * @returns
   */
  async findAll(user: string, character: string) {
    return (await this.characterService.findOne(user, character))?.partners;
  }

  /**
   * Create a new partner.
   * @param query
   * @param character
   * @param partner
   * @returns
   */
  async create(query: string, character: string, partner: Partner) {
    const user = await this.characterService.findOne(query, character);
    user?.partners.push(partner);
    return user?.ownerDocument().save();
  }

  /**
   * Update a partner.
   * @param user
   * @param character
   * @param id
   * @param partner
   * @returns
   */
  async update(user: string, character: string, id: string, partner: Partner) {
    const char = await this.findOne(user, character, id);
    if (!char) return null;
    char?.set(partner);
    char?.ownerDocument().save();
    return char;
  }

  /**
   * Delete a partner.
   * @param userId
   * @param character
   * @param id
   * @returns
   */
  async delete(userId: string, character: string, id: string) {
    const char = await this.findOne(userId, character, id);
    if (!char) return null;
    char?.remove();
    char?.ownerDocument().save();
    return char;
  }
}

/**
 * Inventory Item Service
 */
@Injectable()
export class ItemService {
  /**
   * Constructor
   * @param characterService
   * @param userService
   */
  constructor(private readonly characterService: CharacterService, private readonly userService: UserService) {}

  /**
   * Find a character's inventory item by name.
   * @param query
   * @param character
   * @param itemName
   * @returns
   */
  async findItem(query: string, character: string, itemName: string) {
    const user = await this.characterService.findOne(query, character);
    return user?.inventory.find((item) => item.name === itemName);
  }

  /**
   * Complete a purchase.
   * @param query
   * @param character
   * @param items
   * @returns
   */
  async buy(query: string, character: string, ...items: Item[]) {
    const user = await this.characterService.findOne(query, character);
    if (!user) return null;
    for (const item of items) {
      const existing = await this.findItem(query, character, item.name);
      if (!existing) user.inventory.push(item);
      else {
        const total = existing.price.adjusted.reduce((acc, curr) => acc + curr.quantity, 0) + item.price.adjusted.reduce((acc, curr) => acc + curr.quantity, 0);
        if (total > (item?.limit || 0)) return null;
        for (const price of item.price.adjusted) {
          const existingPrice = existing.price.adjusted.find((adjusted) => {
            if (adjusted.price === price.price) adjusted.quantity += price.quantity;
          });
          if (existing.name === 'Energy Point') user.ep = existing.price.adjusted.reduce((acc, curr) => acc + curr.quantity, 0);
          if (!existingPrice) existing.price.adjusted.push(price);
        }
      }
    }
    return user.ownerDocument().save();
  }

  /**
   * Sell items.
   * @param query
   * @param character
   * @param items
   * @returns
   */
  async sell(query: string, character: string, ...items: Item[]) {
    const user = await this.characterService.findOne(query, character);
    if (!user) return null;
    for (const item of items) {
      const existing = await this.findItem(query, character, item.name);
      if (!existing) return null;
      for (const price of item.price.adjusted) {
        const existingPrice = existing.price.adjusted.find((adjusted) => {
          if (adjusted.price === price.price) adjusted.quantity -= price.quantity;
        });
        if (!existingPrice) return null;
      }
      if (existing.name === 'Energy Point') user.ep = existing.price.adjusted.reduce((acc, curr) => acc + curr.quantity, 0);
      if (existing.price.adjusted.reduce((acc, curr) => acc + curr.quantity, 0) === 0) existing.remove();
    }
    return user.ownerDocument().save();
  }

  /**
   * Sell all price points of a list of items.
   * @param query
   * @param character
   * @param items
   * @returns
   */
  async sellMany(query: string, character: string, items: Item[]) {
    const user = await this.characterService.findOne(query, character);
    user?.inventory.pull(...items);
    return user?.ownerDocument().save();
  }

  /**
   * Adjust a user's currencies after a purchase or sale.
   * @param query
   * @param currencies
   * @returns
   */
  async adjustCurrencies(query: string, currencies: { [currency: string]: number }) {
    const user = await this.userService.findOne(query);
    if (!user) return null;
    user.currencies.Bits += currencies.Bits || 0;
    user.currencies.Digitokens += currencies.Digitokens || 0;
    return user?.save();
  }
}
