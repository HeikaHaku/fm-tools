import { Router } from 'express';
const router = Router();
import { auth, staffAuth } from '../config/auth';
import {
  fetchCharacter,
  newCharacter,
  updateCharacter,
  modifyCharacter,
  deleteCharacter,
  createCharacter,
  newPartner,
  updatePartner,
  modifyPartner,
  deletePartner,
  createPartner,
  buyItems,
  sellItem,
  updateInventory,
  modifyInventory,
} from './controller';

router.get('/me/:id', auth, fetchCharacter);
router.post('/new/character/', auth, newCharacter);
router.post('/update/character/:id', auth, updateCharacter);
router.post('/modify/character/:name/:id', auth, staffAuth, modifyCharacter);
router.delete('/delete/character/:id', auth, deleteCharacter);
router.post('/create/new/character/:name', auth, createCharacter);

router.post('/new/partner/:character', auth, newPartner);
router.post('/update/partner/:character/:id', auth, updatePartner);
router.post('/modify/partner/:name/:character/:id', auth, staffAuth, modifyPartner);
router.delete('/delete/partner/:character/:id', auth, deletePartner);
router.post('/create/new/partner/:name/:character', auth, staffAuth, createPartner);

router.post('/buy/items/:character', auth, buyItems);
router.post('/sell/item/:character', auth, sellItem);
router.post('/update/inventory/:id', auth, updateInventory);
router.post('/modify/inventory/:name/:id', auth, staffAuth, modifyInventory);

export default router;
