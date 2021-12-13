import { Router } from 'express';
const router = Router();
import {
  fetchFormula,
  fetchAllFormulas,
  evaluate,
  newFormula,
  updateFormula,
  deleteFormula,
  fetchPL,
  fetchAllPLs,
  newPL,
  updatePL,
  deletePL,
} from './controller';
import { auth, staffAuth } from '../config/auth';

router.get('/formula/:name', auth, staffAuth, fetchFormula);
router.get('/all/formulas', auth, staffAuth, fetchAllFormulas);
router.post('/calc/:name', evaluate);
router.post('/new/formula', auth, staffAuth, newFormula);
router.post('/update/formula/:name', auth, staffAuth, updateFormula);
router.delete('/delete/formula/:name', auth, staffAuth, deleteFormula);

router.get('/pl/:name', auth, staffAuth, fetchPL);
router.get('/all/pls', fetchAllPLs);
router.post('/new/pl', auth, staffAuth, newPL);
router.post('/update/pl/:name', auth, staffAuth, updatePL);
router.delete('/delete/pl/:name', auth, staffAuth, deletePL);

export default router;
