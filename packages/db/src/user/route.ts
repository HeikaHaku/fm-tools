import { Router } from 'express';
const router = Router();
import { auth, verifyToken } from '../config/auth';
/* eslint-disable @typescript-eslint/no-unused-vars */
import { registerNewUser, loginUser, getUserDetails, findAll, changePassword, changeEmail, verifyEmailChange, update, deleteUser } from './controller';

router.post('/register', registerNewUser);
router.post('/login', loginUser);
router.post('/update/:username', update);
router.get('/me', auth, getUserDetails);
router.get('/all/users', auth, findAll);

router.post('/change/password', auth, changePassword);
router.post('/change/email', auth, changeEmail);
router.post('/verify/change/email', auth, verifyToken, verifyEmailChange);

export default router;
