import Users from '../user/model';
import Audits from '../admin/model';
import { CartTotals } from '@fm-tools/core';
import { Request, Response } from 'express';
import { union } from 'lodash-es';
import { Currency } from '@fm-tools/core';

/* ------------Character------------- */

export const fetchCharacter = async (req: Request, res: Response) => {
  const user = await Users.findOne({
    name: JSON.parse(req.params['userData']).name,
  });
  if (!user)
    return res.status(404).json({
      title: 'User Not Found',
      err: {
        message: `User ${JSON.parse(req.params['userData']).name} not found.`,
      },
    });
  const chr = user.characters.find((character) => character._id === req.params['id']);
  if (!chr)
    return res.status(404).json({
      title: 'No Character Found',
      err: {
        message: `Character ${req.params['id']} not found.`,
      },
    });
  return res.status(200).json({
    message: 'Character found.',
    character: chr,
  });
};

export const newCharacter = async (req: Request, res: Response) => {
  const user = await Users.findOne({
    name: JSON.parse(req.params['userData']).name,
  });
  if (!user)
    return res.status(404).json({
      title: 'No User Found',
      err: {
        message: 'User Not Found.',
      },
    });
  user.characters.push(req.body);
  await user.save();
  await new Audits({
    member: JSON.parse(req.params['userData']).name,
    action: 'Created Character',
    other: req.body.name.first,
  }).save();
  return res.status(200).json({
    message: 'Character created.',
    character: user.characters[user.characters.length - 1],
  });
};

export const updateCharacter = async (req: Request, res: Response) => {
  const user = await Users.findOne({
    name: JSON.parse(req.params['userData']).name,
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
    action: 'Updated Character',
    other: character?.name.first,
  }).save();
  return res.status(200).json({
    message: 'Character updated.',
    character: req.body,
  });
};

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

export const deleteCharacter = async (req: Request, res: Response) => {
  const user = await Users.findOne({
    name: JSON.parse(req.params['userData']).name,
  });
  if (!user)
    return res.status(404).json({
      title: 'No User Found',
      err: {
        message: 'User Not Found.',
      },
    });
  const character = user.characters.find((character) => character._id.toString() === req.params['id']);
  if (!character)
    return res.status(404).json({
      title: 'No Character Found',
      err: {
        message: 'Character Not Found.',
      },
    });
  user.characters = user.characters.filter((character) => character._id.toString() !== req.params['id']);
  await user.save();
  await new Audits({
    member: JSON.parse(req.params['userData']).name,
    action: 'Deleted Character',
    other: character.name.first,
  }).save();
  return res.status(200).json({
    message: 'Character Deleted.',
    character: character,
  });
};

export const createCharacter = async (req: Request, res: Response) => {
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
  user.characters.push(req.body);
  await user.save();
  await new Audits({
    member: JSON.parse(req.params['userData']).name,
    action: 'Created Character',
    other: `Character: ${req.body.name.first} - User: ${user.name}`,
  }).save();
  return res.status(200).json({
    message: 'Character created.',
    character: user.characters[user.characters.length - 1],
    user: user,
  });
};

/* ---------------Item--------------- */

// TODO: Rewrite buyItems to be more sane.
export const buyItems = async (req: Request, res: Response) => {
  const user = await Users.findOne({
    name: JSON.parse(req.params['userData']).name,
  });
  if (!user)
    return res.status(404).json({
      title: 'No User Found',
      err: {
        message: 'User Not Found.',
      },
    });
  for (const c of Object.values(req.body.total) as CartTotals & { [Symbol.iterator](): IterableIterator<{ name: Currency; num: number; sum: number }> }) {
    if (c.sum > user.currencies[c.name as Currency])
      return res.status(409).json({
        title: `Not Enough ${c.name}`,
        err: {
          message: `You do not have enough ${c.name} to complete this transaction.`,
        },
      });
    else user.currencies[c.name as Currency] -= c.sum;
  }
  const character = await user.characters.find((character) => character._id.toString() === req.params['character']);
  if (!character)
    return res.status(404).json({
      title: 'No Character Found',
      err: {
        message: 'Character Not Found.',
      },
    });
  for (const i of req.body.cart) {
    let ctotal = 0; // Cart Total
    const cprices: number[] = []; // Cart Prices
    for (const adjusted of i.price.adjusted) {
      ctotal += adjusted.quantity;
      cprices.push(adjusted.price);
    }
    for (const item of character.inventory) {
      // TODO: Find an alternative to looping over all items.
      if (item.name === i.name) {
        let total = 0;
        const prices = [];
        for (const adjusted of item.price.adjusted) {
          total += adjusted.quantity;
          prices.push(adjusted.price);
        }

        if (total > (item.limit || 999) && item.name !== 'Energy Point') continue;

        for (const price of union(cprices, prices)) {
          if (prices.includes(price) && cprices.includes(price))
            item.price.adjusted[prices.indexOf(price)].quantity += i.price.adjusted[cprices.indexOf(price)].quantity;
          // TODO: Clean this up/ Optimize this.
          else if (cprices.includes(price)) item.price.adjusted.push(i.price.adjusted(cprices.indexOf(price)));
        }
      }
    }

    if (!character.inventory.find((item) => item.name === i.name)) character.inventory.push(i);
    if (i.name === 'Energy Point') character.ep += ctotal;
  }
  const usr = await user.save();
  await new Audits({
    member: JSON.parse(req.params['userData']).name,
    action: 'Purchased Items',
  }).save();
  delete usr.password;
  return res.status(200).json({
    message: 'Purchase completed.',
    user: usr,
    character: character,
  });
};

export const updateInventory = (_req: Request, _res: Response) => ({});

export const modifyInventory = (_req: Request, _res: Response) => ({});

// TODO: Rewrite sellItems to be more sane.
export const sellItem = async (req: Request, res: Response) => {
  const user = await Users.findOne({
    name: JSON.parse(req.params['userData']).name,
  });
  if (!user)
    return res.status(404).json({
      title: 'No User Found',
      err: {
        message: 'User Not Found.',
      },
    });
  const character = user.characters.find((character) => character._id.toString() === req.params['character']);
  if (!character)
    return res.status(404).json({
      title: 'Character Not Found',
      err: {
        message: 'Character Not Found.',
      },
    });
  for (const item of character.inventory) {
    if (item.name === req.body.item) {
      const adjusted = item.price.adjusted.find((adjusted) => adjusted.price == req.body.price);
      if (!adjusted) continue;
      if (req.body.quantity > adjusted.quantity)
        return res.status(500).json({
          title: 'Something went wrong.',
          err: 'Quantity is too big.',
        });
      adjusted.quantity -= req.body.quantity;
      user.currencies[item.price.currency] += req.body.quantity * req.body.price;
      break;
    }
  }
  character.inventory = character.inventory.filter((item) => {
    let total = 0;
    for (const price of item.price.adjusted) {
      total += price.quantity;
    }
    return total > 0;
  });

  await user.save();
  await new Audits({
    member: JSON.parse(req.params['userData']).name,
    action: 'Sold Item',
    other: `Character: ${character?.name.first} - Item: ${req.body.item} - Quantity: ${req.body.quantity} - Price: ${req.body.price}`,
  }).save();
  return res.status(200).json({
    message: 'Item Sold Successfully.',
    item: req.body.item,
    character: character,
  });
};

/* -------------Partner-------------- */

export const newPartner = async (req: Request, res: Response) => {
  const user = await Users.findOne({
    name: JSON.parse(req.params['userData']).name,
  });
  if (!user)
    return res.status(404).json({
      title: 'No User Found',
      err: {
        message: 'User Not Found.',
      },
    });
  const character = await user.characters.find((character) => character._id.toString() === req.params['character']);
  if (!character)
    return res.status(404).json({
      title: 'No Character Found',
      err: {
        message: 'Character Not Found.',
      },
    });
  character.partners.push(req.body);
  await user.save();
  await new Audits({
    member: JSON.parse(req.params['userData']).name,
    action: 'Created Partner',
    other: `Partner: ${req.body.name} - Character: ${character.name.first}`,
  }).save();
  return res.status(200).json({
    message: 'Partner created.',
    partner: character.partners[character.partners.length - 1],
  });
};

export const updatePartner = async (req: Request, res: Response) => {
  const user = await Users.findOne({
    name: JSON.parse(req.params['userData']).name,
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
    action: 'Updated Partner',
    other: `Partner: ${partner?.name.first} - Character: ${character.name.first}`,
  }).save();
  return res.status(200).json({
    message: 'Partner Updated.',
    partner: req.body,
  });
};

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

export const deletePartner = async (req: Request, res: Response) => {
  const user = await Users.findOne({
    name: JSON.parse(req.params['userData']).name,
  });
  if (!user)
    return res.status(404).json({
      title: 'No User Found',
      err: {
        message: 'User Not Found.',
      },
    });
  const character = user.characters.find((character) => character._id.toString() === req.params['character']);
  if (!character)
    return res.status(404).json({
      title: 'No Character Found',
      err: {
        message: 'Character Not Found.',
      },
    });
  const partner = character.partners.find((partner) => partner._id.toString() === req.params['id']);
  if (!partner)
    return res.status(404).json({
      title: 'No Partner Found',
      err: {
        message: 'Partner Not Found.',
      },
    });
  character.partners = character.partners.filter((partner) => partner._id.toString() !== req.params['id']);
  await user.save();
  await new Audits({
    member: JSON.parse(req.params['userData']).name,
    action: 'Deleted Partner',
    other: `Partner: ${partner.name.first} - Character: ${character.name.first}`,
  }).save();
  return res.status(200).json({
    message: 'Partner Deleted.',
    partner: partner,
  });
};

export const createPartner = async (req: Request, res: Response) => {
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
  const character = await user.characters.find((character) => character._id.toString() === req.params['character']);
  if (!character)
    return res.status(404).json({
      title: 'No Character Found',
      err: {
        message: 'Character Not Found.',
      },
    });
  character.partners.push(req.body);
  await user.save();
  await new Audits({
    member: JSON.parse(req.params['userData']).name,
    action: 'Created Partner',
    other: `Partner: ${req.body.name} - Character: ${character.name.first} - User: ${user.name}`,
  }).save();
  return res.status(200).json({
    message: 'Partner created.',
    partner: character.partners[character.partners.length - 1],
    character: character,
    user: user,
  });
};

/* --------------Coupon-------------- */

export const fetchCoupon = (_req: Request, _res: Response) => ({});

export const newCoupon = (_req: Request, _res: Response) => ({});

export const updateCoupon = (_req: Request, _res: Response) => ({});

export const deleteCoupon = (_req: Request, _res: Response) => ({});

/* --------------Credit-------------- */

export const fetchCredit = (_req: Request, _res: Response) => ({});

export const newCredit = (_req: Request, _res: Response) => ({});

export const updateCredit = (_req: Request, _res: Response) => ({});

export const deleteCredit = (_req: Request, _res: Response) => ({});
