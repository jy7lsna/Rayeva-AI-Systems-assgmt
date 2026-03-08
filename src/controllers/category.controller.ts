import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { processCategoryGeneration } from '../services/category.service';
import { aiLogger } from '../utils/logger';

const categoryRequestSchema = z.object({
    productName: z.string().min(2, "Product name is required"),
    description: z.string().min(10, "Description must be at least 10 characters long")
});

export const generateCategory = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { productName, description } = categoryRequestSchema.parse(req.body);

        aiLogger.info(`Starting category generation for: ${productName}`);

        const startTime = Date.now();
        const result = await processCategoryGeneration(productName, description);
        const duration = Date.now() - startTime;

        aiLogger.info(`Category generation successful for: ${productName}`, { duration_ms: duration });

        res.json({
            success: true,
            data: result
        });
    } catch (error) {
        aiLogger.error('Error generating category', error);
        next(error);
    }
};
