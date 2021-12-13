import Users from './model';
import Mail from '../mailer/model';
import Audit from '../admin/model';
import nodeMailer from 'nodemailer';
// @ts-ignore
import credentials from '../../.credentials.json';
// @ts-ignore
import token from '../../token.json';
import { Request, Response } from 'express';
import { User, Role } from '@fm-tools/core';
import { pick } from 'lodash-es';

export const registerNewUser = async (req: Request, res: Response) => {
  Users.find({}, (err: Error, users) => {
    if (err)
      return res.status(500).json({
        title: 'Something went wrong.',
        err: err,
      });

    if (req.body.role) delete req.body.role;
    const user = new Users(req.body);
    if (!users.length) user.role = Role.Root;

    Users.findOne(
      {
        username: user.name,
      },
      (err: Error, usr: User) => {
        if (err)
          return res.status(500).json({
            title: 'Something went wrong.',
            err: err,
          });
        if (usr)
          return res.status(400).json({
            title: 'User Already Exists.',
            err: {
              message: 'Username is taken.',
            },
          });

        user.save(async (err, usr) => {
          if (err)
            return res.status(500).json({
              title: 'Something went wrong.',
              err: err,
            });
          const token = await usr.generateAuthToken();
          await new Audit({
            member: user.name,
            action: 'Registered',
          }).save();
          return res.status(200).json({
            message: `Successfully Registered New User ${usr.name}`,
            usr,
            token,
          });
        });
      }
    );
  });
};

export const loginUser = async (req: Request, res: Response) => {
  try {
    const username = req.body.name;
    const password = req.body.password;
    const user = await Users.findByCredentials(username, password);
    if (!user) {
      return res.status(401).json({
        error: 'Login failed! Check authentication credentials.',
      });
    }
    const token = await user.generateAuthToken();
    return res.status(201).json({
      user,
      token,
    });
  } catch (err) {
    res.status(400).json({
      err: err,
    });
  }
};
export const getUserDetails = async (req: Request, res: Response) => {
  await res.json(req.params['userData']);
};

export const findAll = async (_req: Request, res: Response) => {
  const all_users = await Users.find({});
  const users = [];
  for (const user of all_users) {
    delete user.password;
    users.push(user);
  }
  return res.status(200).json({
    message: `Found ${users.length} Members.`,
    users: users,
  });
};

export const findOne = (_req: Request, _res: Response) => ({});

export const update = (req: Request, res: Response) => {
  let user = req.body;
  if (user.name != req.params['username'])
    return res.status(400).json({
      title: 'Username does not match api call.',
      obj: {
        user: pick(user, 'name'),
        api: req.params['username'],
      },
    });
  user = JSON.parse(JSON.stringify(user));
  delete user._id;
  Users.findOneAndUpdate(
    {
      username: user.name,
    },
    user,
    (err: Error, usr: User) => {
      if (err)
        return res.status(500).json({
          title: 'Something went wrong.',
          err: err,
        });
      if (!usr)
        return res.status(404).json({
          title: 'No User Found',
          err: {
            message: 'User Not Found.',
          },
        });
      else {
        delete usr.password;
        return res.status(200).json({
          message: 'Updated successfully.',
          obj: usr,
        });
      }
    }
  );
};

export const deleteUser = (_req: Request, _res: Response) => ({});

export const changePassword = async (req: Request, res: Response) => {
  let user;
  try {
    user = await Users.findByCredentials(JSON.parse(req.params['userData']).name, req.body.password);
  } catch (err) {
    return res.status(409).json({
      title: 'Invalid Password.',
      err: err,
    });
  }

  user.password = req.body.new_password;
  await user.save();
  await new Audit({
    member: user.name,
    action: 'Changed Password',
  }).save();
  delete user.password;
  return res.status(200).json({
    message: 'Password Changed Successfully.',
    user: user,
  });
};

export const changeEmail = async (req: Request, res: Response) => {
  let user;
  try {
    user = await Users.findByCredentials(JSON.parse(req.params['userData']).name, req.body.password);
  } catch (err) {
    return res.status(409).json({
      title: 'Invalid Password.',
      err: err,
    });
  }
  let mail = await Mail.findOne({
    name: user.name,
  });
  if (mail)
    return res.status(500).json({
      title: 'Something went wrong.',
      err: 'Mail could not be created.',
    });
  mail = new Mail({
    name: user.name,
  });
  if (!mail)
    return res.status(500).json({
      title: 'Something went wrong.',
      err: 'Mail could not be created.',
    });
  await mail.save();
  const transporter = nodeMailer.createTransport({
    service: 'Gmail',
    auth: {
      type: 'OAuth2',
      user: process.env.EMAIL,
      clientId: credentials.installed.client_id,
      clientSecret: credentials.installed.client_secret,
      refreshToken: token.refresh_token,
      accessToken: token.access_token,
      expires: token.expiry_date,
    },
  } as any);
  const emailToken = await user.generateAccountToken(mail.created, {
    _id: user._id,
    name: user.name,
    email: user.email,
    new_email: req.body.new_email,
  });
  const text = `Someone, hopefully you, has requested a change of Email to ${req.body.new_email}. 
If this was not you, or if you do not recognize this email, please ignore this message or click the link at the bottom to change your password. 
  
To confirm your change of email, click the following link: (Note: Link will expire after an hour.) 
https://fm.omnious.org/change/email?username=${user.name}&token=${emailToken}

If you did not request this change, you may click here instead to change your password: (Note: this link will also expire in an hour.)
https://fm.omnious.org/reset/password?username=${user.name}&token=${emailToken}
`;
  const mailOptions = {
    to: user.email,
    subject: 'Email Change for fm.omnious.org',
    text: text,
  };

  transporter.sendMail(mailOptions, (err, info) => {
    if (err)
      return res.status(500).json({
        title: 'Something went wrong.',
        err: err,
      });
    return res.status(201).json({
      title: `Message ${info.messageId} Sent`,
      message: info.response,
    });
  });
};

export const verifyEmailChange = async (req: Request, res: Response) => {
  const user = JSON.parse(req.params['user']);
  user.email = JSON.parse(req.params['decoded']).new_email;
  await user.save();
  await Mail.deleteOne({
    name: user.name,
  });
  await new Audit({
    member: user.name,
    action: 'Changed Email',
  }).save();
  return res.status(200).json({
    title: 'Email Change Successful.',
    message: `Successfully changed Email for ${user.name} to ${user.email}.`,
  });
};

export const changeUsername = async (_req: Request, _res: Response) => ({});
