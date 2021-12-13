/* eslint-disable @typescript-eslint/no-unused-vars */
import { db } from './db';
import { Router } from 'express';
const router = Router();

router.use('/admin', (await import('../admin/route')).default);
router.use('/characters', (await import('../characters/route')).default);
router.use('/ca', (await import('../charapp/route')).default);
router.use('/ep', (await import('../epcalc/route')).default);
router.use('/reset', (await import('../mailer/route')).default);
router.use('/shop', (await import('../shop/route')).default);
router.use('/user', (await import('../user/route')).default);
router.use('/stats', (await import('../stats/route')).default);

router.all('/', (req, res) => {
  res.status(400).send('Page Not Found.');
});

export default router;
