import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';

export const errorHandler = (
    err: Error,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    console.error('[Global Error]', err);

    if (err instanceof ZodError) {
        return res.status(400).json({
            success: false,
            error: 'Validation failed',
            details: err.errors,
        });
    }

    res.status(500).json({
        success: false,
        error: 'Internal Server Error',
        message: err.message,
    });
};
