import { pick } from 'lodash-es';
import Audits from './model';
import Users from '../user/model';
import { Audit } from '.';
import { User } from '../user';
import { Request, Response } from 'express';

export const fetchUser = async (req: Request, res: Response) => {
  const user = await Users.findOne({
    name: req.params['username'],
  });
  if (!user)
    return res.status(404).json({
      title: 'No User Found',
      err: {
        message: 'User Not Found.',
      },
    });
  delete user.password;
  return res.status(200).json({
    message: 'User found.',
    user: user,
  });
};

export const updateMember = (req: Request, res: Response) => {
  let user = req.body;
  let username = req.params['username'];
  if (user.name != username)
    return res.status(400).json({
      title: 'Username does not match api call.',
      obj: {
        user: pick(user, 'name'),
        api: username,
      },
    });
  Users.findOne(
    {
      name: username,
    },
    (err: Error, userData: User) => {
      if (err)
        return res.status(500).json({
          title: 'Something went wrong.',
          err: err,
        });
      if (!userData)
        return res.status(404).json({
          title: 'No User Found',
          err: {
            message: 'User Not Found.',
          },
        });
      let access = {
        Member: 0,
        Staff: 1,
        Admin: 2,
        Root: 3,
      };
      if (userData.role !== user.role && (userData.role === 'Root' || access[JSON.parse(req.params['staffData']).role as never] < access[userData.role]))
        return res.status(400).json({
          title: 'Unauthorized',
          message: `${userData.role === 'Root' ? 'Root User cannot be changed through the Admin CP.' : 'You cannot modify this user.'}`,
        });
      userData.role = user.role;
      userData.currencies = user.currencies;
      userData.save(async (err) => {
        if (err)
          return res.status(500).json({
            title: 'Something went wrong.',
            err: err,
          });
        else {
          await new Audits({
            member: JSON.parse(req.params['userData']).name,
            action: 'Edited Member',
            other: user.name,
          }).save();
          return res.status(200).json({
            message: 'Updated successfully.',
            obj: pick(user, ['name', 'email', 'role']),
          });
        }
      });
    }
  );
};

export const fetchAudits = async (req: Request, res: Response) => {
  const audits = await Audits.find({});
  return res.status(200).json({
    message: `Found ${audits.length} Members.`,
    audits: audits,
  });
};
