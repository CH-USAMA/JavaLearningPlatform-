import { Router } from 'express';
import { createNote, getNotes } from '../controllers/noteController';
import { protect } from '../middlewares/authMiddleware';

const router = Router();

router.route('/').post(protect, createNote).get(protect, getNotes);

export default router;
