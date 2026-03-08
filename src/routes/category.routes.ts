import { Router } from 'express';
import { generateCategory } from '../controllers/category.controller';

const router = Router();

router.post('/generate', generateCategory);

export default router;
