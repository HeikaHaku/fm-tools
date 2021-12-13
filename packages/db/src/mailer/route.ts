import { Router } from 'express';
const router = Router();
import { resetPassword, verifyResetPassword } from './controller';
import { verifyToken } from '../config/auth';

router.post('/password', resetPassword);
router.post('/verify/password', verifyToken, verifyResetPassword);

export default router;
