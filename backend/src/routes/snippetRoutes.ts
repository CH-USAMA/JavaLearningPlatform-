import { Router } from 'express';
import { createSnippet, getSnippets, executeJavaCode } from '../controllers/snippetController';
import { protect } from '../middlewares/authMiddleware';

const router = Router();

router.post('/run', executeJavaCode);
router.route('/').post(protect, createSnippet).get(protect, getSnippets);

export default router;
