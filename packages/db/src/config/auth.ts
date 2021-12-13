import { JwtPayload, verify } from 'jsonwebtoken';
const SECRET = process.env.SECRET || 'secret'; // Failsafe if secret is missing.
import Users from '../user/model';
import Mails from '../mailer/model';
import { User } from '../user';
import { Role } from '@fm-tools/core';
import { NextFunction, Response, Request } from 'express';

export const auth = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '') || '';
    const secret = Buffer.from(SECRET, 'base64');
    let decoded = verify(token, secret) as JwtPayload;

    const user = await Users.findOne({
      _id: decoded._id,
    });
    if (!user) throw new Error('User not Found');

    if (new Date(decoded.updated) < user.updated && decoded.role !== user.role) {
      const new_token = await user.generateAuthToken();
      decoded = verify(new_token, secret) as JwtPayload;
      decoded.token = new_token;
    }

    if (user.name !== decoded.name) decoded.name = user.name;
    if (user.email !== decoded.email) decoded.email = user.email;
    decoded.characters = user.characters;
    decoded.currencies = user.currencies;
    req.params['userData'] = JSON.stringify(decoded);
    next();
  } catch (err) {
    return res.status(401).json({
      message: 'Authentication Failed.',
      err: err,
    });
  }
};

export const staffAuth = (req: Request, res: Response, next: NextFunction) => {
  let staff: User = JSON.parse(req.params['userData']);
  Users.findOne(
    {
      name: staff.name,
    },
    (err: Error, staffData: User) => {
      if (err)
        return res.status(500).json({
          title: 'Something went wrong.',
          err: err,
        });
      /*let access: Role = {
        Member: 0,
        Staff: 1,
        Admin: 2,
        Root: 3,
      };*/
      if (staff.name !== staffData.name && (Role[staffData.role] as never < Role['Staff'] || Role[staff.role] as never < Role.Staff))
        return res.status(401).json({
          title: 'Unauthorized Access.',
          message: 'Authorization failed.',
        });
      req.params['staffData'] = JSON.stringify(staffData);
      next();
    }
  );
};

export const verifyToken = async (req: Request, res: Response, next: NextFunction) => {
  const user = await Users.findOne({ name: req.body.username });
  if (!user)
    return res.status(404).json({
      title: 'No User Found',
      err: {
        message: 'User Not Found.',
      },
    });
  const mail = await Mails.findOne({ name: user.name });
  if (!mail)
    return res.status(404).json({
      title: 'No User Found',
      err: {
        message: 'User Not Found.',
      },
    });
  const secret = Buffer.from(`${user._id.toString()}-${SECRET}-${user.password}-${mail.created}`, 'base64');
  try {
    let decoded = verify(req.body.token, secret) as JwtPayload;
    req.params['decoded'] = JSON.stringify(decoded);
    req.params['user'] = JSON.stringify(user);
    next();
  } catch (err) {
    return res.status(401).json({
      message: 'Authentication Failed.',
      err: err,
    });
  }
};
