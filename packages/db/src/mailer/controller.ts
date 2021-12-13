import nodemailer from 'nodemailer';
import Users from '../user/model';
import Mails from './model';
import Audits from '../admin/model';
// @ts-ignore
import credentials from '../../.credentials.json';
// @ts-ignore
import token from '../../token.json';
import { Request, Response } from 'express';
import { User } from '@fm-tools/core';

export const resetPassword = async (req: Request, res: Response) => {
  const user = await Users.findOne({
    name: req.body.username,
  });
  if (!user)
    return res.status(404).json({
      title: 'No User Found',
      err: {
        message: 'User Not Found.',
      },
    });
  let mail = await Mails.findOne({
    name: user.name,
  });
  if (mail)
    return res.status(500).json({
      title: 'Something went wrong.',
      err: 'Mail could not be created.',
    });
  mail = new Mails({
    name: user.name,
  });
  if (!mail)
    return res.status(500).json({
      title: 'Something went wrong.',
      err: 'Mail could not be created.',
    });
  await mail.save();
  const transporter = nodemailer.createTransport({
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
  const resetToken = await user.generateAccountToken(mail.created, {
    _id: user._id,
    name: user.name,
    email: user.email,
  });
  const text = `Someone, hopefully you, has requested a Password Reset. 
If this was not you, please ignore this message. 
  
To reset your password, click the following link (Note: Link will expire after an hour.): 
https://fm.omnious.org/reset/password?username=${user.name}&token=${resetToken}`;
  const mailOptions = {
    to: user.email,
    subject: 'Password Reset for fm.omnious.org',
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

export const verifyResetPassword = async (req: Request, res: Response) => {
  Users.findOne({ name: JSON.parse(req.params['user']).name }, async (err: Error, user: User) => {
    if (err || !user)
      return res.status(500).json({
        title: 'Something went wrong.',
        err: err,
      });

    user.password = req.body.password;
    await user.save();
    await Mails.deleteOne({
      name: user.name,
    });
    await new Audits({
      member: user.name,
      action: 'Reset Password',
    }).save();
    return res.status(200).json({
      title: 'Password Reset Successful.',
      message: `Successfully reset password for ${user.name}, please log in.`,
    });
  });
};
