import { Router } from 'express';
const router = Router();
import {
  fetchClass,
  fetchAllClasses,
  newClass,
  updateClass,
  deleteClass,
  fetchSubclass,
  newSubclass,
  updateSubclass,
  deleteSubclass,
  moveSubclass,
} from './controller';
import { auth, staffAuth } from '../config/auth';

router.get('/class/:name', fetchClass);
router.get('/all/classes', fetchAllClasses);
router.post('/new/class', auth, staffAuth, newClass);
router.post('/update/class/:name', auth, staffAuth, updateClass);
router.delete('/delete/class/:name', auth, staffAuth, deleteClass);

router.get('/subclass/:class/:name', fetchSubclass);
router.post('/new/subclass/:class', auth, staffAuth, newSubclass);
router.post('/update/subclass/:class/:name', auth, staffAuth, updateSubclass);
router.delete('/delete/subclass/:class/:name', auth, staffAuth, deleteSubclass);
router.post('/move/subclass/:old/:new/:name', auth, staffAuth, moveSubclass);

export default router;
