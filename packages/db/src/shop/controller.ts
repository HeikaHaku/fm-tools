import Shops from './model';
import { Request, Response } from 'express';
import Audits from '../admin/model';
import { Shop } from '@fm-tools/core';

/* ---------------Shop--------------- */

export const fetchShop = (req: Request, res: Response) => {
  Shops.findOne(
    {
      name: req.params['name'],
    },
    (err: Error, shop: Shop) => {
      if (err)
        return res.status(500).json({
          title: 'Something went wrong.',
          err: err,
        });

      if (!shop)
        return res.status(404).json({
          title: 'No Shop Found',
          err: {
            message: `Shop ${req.params['name']} not found.`,
          },
        });
      return res.status(200).json({
        message: 'Shop found.',
        shop: shop,
      });
    }
  );
};

export const fetchAllShops = (req: Request, res: Response) => {
  Shops.find((err: Error, shops: Shop[]) => {
    if (err)
      return res.status(500).json({
        title: 'Something went wrong.',
        err: err,
      });
    return res.status(200).json({
      message: 'Shops fetched.',
      shops: shops,
    });
  });
};

export const newShop = (req: Request, res: Response) => {
  Shops.findOne(
    {
      name: req.body.name,
    },
    (err: Error, shop: Shop) => {
      if (err)
        return res.status(500).json({
          title: 'Something went wrong.',
          err: err,
        });
      if (shop)
        return res.status(400).json({
          title: 'Shop Already Exists.',
          err: {
            message: `Shop ${req.body.name} already exists.`,
          },
        });

      const newShop = new Shops(req.body);
      newShop
        .save()
        .then(async (shp: Shop) => {
          await new Audits({
            member: JSON.parse(req.params['userData']).name,
            action: 'Created Shop',
            other: shp.name,
          }).save();

          return res.status(200).json({
            message: `Successfully Saved New Shop ${shp.name}`,
            shop: shp,
          });
        })
        .catch(async (err) => {
          return res.status(500).json({
            title: 'Something went wrong.',
            err: err,
          });
        });
    }
  );
};

export const newItem = (req: Request, res: Response) => {
  Shops.findOne(
    {
      name: req.params['shop'],
    },
    (err: Error, shop: Shop) => {
      if (err)
        return res.status(500).json({
          title: 'Something went wrong.',
          err: err,
        });

      if (!shop)
        return res.status(404).json({
          title: 'No Shop Found',
          err: {
            message: `Shop ${req.params['name']} not found.`,
          },
        });

      shop.inventory.push(req.body);
      shop.save(async (err) => {
        if (err)
          return res.status(500).json({
            title: 'Something went wrong.',
            err: err,
          });

        await new Audits({
          member: JSON.parse(req.params['userData']).name,
          action: 'Created Item',
          other: `Item: ${req.body.name} - Shop: ${req.params['shop']}`,
        }).save();

        return res.status(200).json({
          message: `Successfully Saved New Item ${req.body.name} to Shop ${req.params['shop']}.`,
          item: req.body,
        });
      });
    }
  );
};

export const updateShop = (req: Request, res: Response) => {
  Shops.findOne(
    {
      name: req.params['name'],
    },
    (err: Error, shop: Shop) => {
      if (err)
        return res.status(500).json({
          title: 'Something went wrong.',
          err: err,
        });
      if (!shop)
        return res.status(404).json({
          title: 'No Shop Found',
          err: {
            message: `Shop ${req.params['name']} not found.`,
          },
        });
      shop.name = req.body.name;
      shop.visibility = req.body.visibility;
      shop.currency = req.body.currency;
      shop.image = req.body.image;
      shop.save(async (err, shp) => {
        if (err)
          return res.status(500).json({
            title: 'Something went wrong.',
            err: err,
          });
        await new Audits({
          member: JSON.parse(req.params['userData']).name,
          action: 'Updated Shop',
          other: shp.name,
        }).save();
        return res.status(200).json({
          message: `Successfully Updated Shop ${shp.name}`,
          shop: shp,
        });
      });
    }
  );
};

export const updateItem = (req: Request, res: Response) => {
  Shops.findOne(
    {
      name: req.params['shop'],
    },
    (err: Error, shop: Shop) => {
      if (err)
        return res.status(500).json({
          title: 'Something went wrong.',
          err: err,
        });

      if (!shop)
        return res.status(404).json({
          title: 'No Shop Found',
          err: {
            message: `Shop ${req.params['shop']} not found.`,
          },
        });

      try {
        const old = shop.inventory
          .find((category) => category.category === req.params['category'])
          ?.items.find((item, index, items) => (item.name === req.params['name'] ? (items[index] = req.body) : false));
        if (!old)
          return res.status(404).json({
            title: 'No Item Found',
            err: {
              message: `Item ${req.params['name']} not found.`,
            },
          });

        shop.save(async (err) => {
          if (err)
            return res.status(500).json({
              title: 'Something went wrong.',
              err: err,
            });

          await new Audits({
            member: JSON.parse(req.params['userData']).name,
            action: 'Updated Item',
            other: `Item: ${req.params['name']} - Shop: ${req.params['shop']}`,
          }).save();

          return res.status(200).json({
            message: `Successfully Updated Item ${req.params['name']} in Shop ${req.params['shop']}.`,
            item: req.body,
            old: old,
          });
        });
      } catch (err) {
        return res.status(500).json({
          title: 'Something went wrong.',
          err: err,
        });
      }
    }
  );
};

export const deleteShop = (req: Request, res: Response) => {
  Shops.findOneAndDelete(
    {
      name: req.params['name'],
    },
    async (err: Error, shop: Shop) => {
      if (err)
        return res.status(500).json({
          title: 'Something went wrong.',
          err: err,
        });
      if (!shop)
        return res.status(404).json({
          title: 'No Shop Found',
          err: {
            message: `Shop ${req.params['name']} not found.`,
          },
        });
      await new Audits({
        member: JSON.parse(req.params['userData']).name,
        action: 'Deleted Shop',
        other: shop.name,
      }).save();
      return res.status(200).json({
        message: `Successfully Deleted Shop ${shop.name}`,
        shop: shop,
      });
    }
  );
};

export const deleteItem = (req: Request, res: Response) => {
  Shops.findOne(
    {
      name: req.params['shop'],
    },
    (err: Error, shop: Shop) => {
      if (err)
        return res.status(500).json({
          title: 'Something went wrong.',
          err: err,
        });

      if (!shop)
        return res.status(404).json({
          title: 'No Shop Found',
          err: {
            message: `Shop ${req.params['shop']} not found.`,
          },
        });

      const item = shop.inventory.find((category) => category.category === req.params['category'])?.items.find((item) => item.name === req.params['name']);
      if (!item)
        return res.status(404).json({
          title: 'No Item Found',
          err: {
            message: `Item ${req.params['name']} not found.`,
          },
        });

      item.remove();
      return shop
        .save()
        .then(async () => {
          await new Audits({
            member: JSON.parse(req.params['userData']).name,
            action: 'Deleted Item',
            other: `Item: ${req.params['name']} - Shop: ${req.params['shop']}`,
          }).save();
          return res.status(200).json({
            message: `Successfully Deleted Item ${req.params['name']} from Shop ${req.params['shop']}.`,
            shop: shop,
          });
        })
        .catch(async (err) =>
          res.status(500).json({
            title: 'Something went wrong.',
            err: err,
          })
        );
    }
  );
};

export const uploadShops = async (req: Request, res: Response) => {
  const shops = req.body;
  //console.log(shops, typeof shops);
  const newShops: Shop[] = [];
  const errors: Error[] = [];

  for (const s of shops) {
    const shop = new Shops(s);
    //console.log(shop, s);
    await shop
      .save()
      .then((shp) => newShops.push(shp))
      .catch((err) => errors.push(err));
  }

  if (errors.length > 0) {
    return res.status(500).json({
      title: 'Something went wrong.',
      errors: errors,
    });
  } else {
    await new Audits({
      member: JSON.parse(req.params['userData']).name,
      action: 'Updated Shop',
      other: 'All',
    }).save();
    return res.status(200).json({
      message: 'Received Data.',
      data: newShops,
    });
  }
};
