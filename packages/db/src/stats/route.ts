import { Router } from 'express';
const router = Router();
import { getWealthiest, getMembers, getStaff, getPopularItems } from './controller';

router.get('/wealthiest/:limit?');
router.get('/members');
router.get('/staff');
router.get('/items/popular');

export default router;
