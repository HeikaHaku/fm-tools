import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { HydratedDocument, Model } from 'mongoose';
import type { Character, Partner, Item } from './schema';
import { UserService } from '../user/service';
import { Currency } from '@fm-tools/core';
import { User } from '../user/schema';

@Injectable()
export class CharacterService {
  //constructor(@InjectModel('User') private userModel: Model<User>) {}
  constructor(private readonly userService: UserService) {}

  async findOne(userId: string, id: string) {
    return (await this.userService.findOne(userId))?.characters?.id(id);
  }

  async findAll(id: string) {
    return (await this.userService.findOne(id))?.characters;
  }

  async create(userId: string, character: Character) {
    const user = await this.userService.findOne(userId);
    user?.characters.push(character);
    return user?.save();
  }

  async update(userId: string, id: string, character: Character) {
    const char = await this.findOne(userId, id);
    if (!char) return null;
    char?.set(character);
    char?.ownerDocument().save();
    return char;
  }

  async delete(userId: string, id: string) {
    const char = await this.findOne(userId, id);
    if (!char) return null;
    char?.remove();
    char?.ownerDocument().save();
    return char;
  }
}

@Injectable()
export class PartnerService {
  constructor(private readonly characterService: CharacterService) {}

  async findOne(userId: string, character: string, id: string) {
    return await (await this.characterService.findOne(userId, character))?.partners?.id(id);
  }

  async findAll(userId: string, character: string) {
    return (await this.characterService.findOne(userId, character))?.partners;
  }

  async create(userId: string, character: string, partner: Partner) {
    const user = await this.characterService.findOne(userId, character);
    user?.partners.push(partner);
    return user?.ownerDocument().save();
  }

  async update(userId: string, character: string, id: string, partner: Partner) {
    const char = await this.findOne(userId, character, id);
    if (!char) return null;
    char?.set(partner);
    char?.ownerDocument().save();
    return char;
  }

  async delete(userId: string, character: string, id: string) {
    const char = await this.findOne(userId, character, id);
    if (!char) return null;
    char?.remove();
    char?.ownerDocument().save();
    return char;
  }
}

@Injectable()
export class ItemService {
  constructor(private readonly characterService: CharacterService, private readonly userService: UserService) {}

  async findItem(userId: string, character: string, itemName: string) {
    const user = await this.characterService.findOne(userId, character);
    return user?.inventory.find((item) => item.name === itemName);
  }

  async buy(userId: string, character: string, ...items: Item[]) {
    const user = await this.characterService.findOne(userId, character);
    if (!user) return null;
    for (const item of items) {
      const existing = await this.findItem(userId, character, item.name);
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

  async sell(userId: string, character: string, ...items: Item[]) {
    const user = await this.characterService.findOne(userId, character);
    if (!user) return null;
    for (const item of items) {
      const existing = await this.findItem(userId, character, item.name);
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

  async sellMany(userId: string, character: string, items: Item[]) {
    const user = await this.characterService.findOne(userId, character);
    user?.inventory.pull(...items);
    return user?.ownerDocument().save();
  }

  async adjustCurrencies(userId: string, currencies: { [currency: string]: number }) {
    const user = await this.userService.findOne(userId);
    if (!user) return null;
    user.currencies.Bits += currencies.Bits || 0;
    user.currencies.Digitokens += currencies.Digitokens || 0;
    return user?.save();
  }
}
