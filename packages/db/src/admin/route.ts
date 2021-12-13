import { Router } from 'express';
const router = Router();
import { auth, staffAuth } from '../config/auth';
import { fetchUser, updateMember, fetchAudits } from './controller';

router.get('/user/:username', auth, staffAuth, fetchUser);
router.post('/user/update/:username', auth, staffAuth, updateMember);

router.get('/all/audits', auth, staffAuth, fetchAudits);

export default router;
