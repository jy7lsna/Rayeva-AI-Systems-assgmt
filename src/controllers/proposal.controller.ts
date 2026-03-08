import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { processProposalGeneration } from '../services/proposal.service';
import { aiLogger } from '../utils/logger';

const proposalRequestSchema = z.object({
    clientName: z.string().min(2, "Client name is required"),
    focusArea: z.string().min(5, "Focus area is required"),
    budgetLimit: z.number().positive("Budget limit must be positive")
});

export const generateProposal = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { clientName, focusArea, budgetLimit } = proposalRequestSchema.parse(req.body);

        aiLogger.info(`Starting proposal generation for: ${clientName}`);
        const startTime = Date.now();

        const result = await processProposalGeneration(clientName, focusArea, budgetLimit);

        const duration = Date.now() - startTime;
        aiLogger.info(`Proposal generation successful for: ${clientName}`, { duration_ms: duration });

        res.json({
            success: true,
            data: result
        });
    } catch (error) {
        aiLogger.error('Error generating proposal', error);
        next(error);
    }
};
