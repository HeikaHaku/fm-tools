import { Router } from 'express';
const router = Router();
import { getWealthiest, getMembers, getStaff, getPopularItems } from './controller';
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { auth } from '../config/auth';

router.get('/wealthiest/:limit?', getWealthiest);
router.get('/members', getMembers);
router.get('/staff', getStaff);
router.get('/items/popular', getPopularItems);

export default router;
