import { Router } from 'express';
const router = Router();
import { fetchShop, fetchAllShops, newShop, newItem, updateShop, updateItem, deleteShop, deleteItem, uploadShops } from './controller';
import { auth, staffAuth } from '../config/auth';

router.get('/shop/:name', fetchShop);
router.get('/all/shops', fetchAllShops);
router.post('/new/shop', auth, staffAuth, newShop);
router.post('/new/item/:shop', auth, staffAuth, newItem);
router.post('/update/shop/:name', auth, staffAuth, updateShop);
router.post('/update/item/:shop/:name', auth, staffAuth, updateItem);
router.delete('/delete/shop/:name', auth, staffAuth, deleteShop);
router.delete('/delete/item/:shop/:name', auth, staffAuth, deleteItem);

router.post('/upload', auth, staffAuth, uploadShops);

/*
router.get('/coupon/:id', fetchCoupon);
router.post('/coupon/new', auth, staffAuth, newCoupon);
router.post('/update/coupon/:id', auth, staffAuth, updateCoupon);
router.delete('/delete/coupon/:id', auth, staffAuth, deleteCoupon);

router.get('/credit/:id', fetchCredit);
router.post('/credit/new', auth, staffAuth, newCredit);
router.post('/update/credit/:id', auth, staffAuth, updateCredit);
router.delete('/delete/credit/:id', auth, staffAuth, deleteCredit);*/

export default router;
