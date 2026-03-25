import { Router } from 'express';
import { getModules } from '../controllers/knowledgeController';

const router = Router();
router.get('/', getModules);

export default router;
