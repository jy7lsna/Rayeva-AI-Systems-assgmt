import { Router } from 'express';
import { generateProposal } from '../controllers/proposal.controller';

const router = Router();

router.post('/generate', generateProposal);

export default router;
