import { Request, Response, NextFunction } from 'express';
import { ApiError } from '../utils/apiError';

export const errorMiddleware = (
    error: Error,
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    console.error('Error:', error);

    if (error instanceof ApiError) {
        res.status(error.statusCode).json({
            success: false,
            statusCode: error.statusCode,
            message: error.message,
        });
        return;
    }

    // Mongoose validation error
    if (error.name === 'ValidationError') {
        const messages = Object.values((error as any).errors).map((err: any) => err.message);
        res.status(400).json({
            success: false,
            statusCode: 400,
            message: 'Validation Error',
            errors: messages,
        });
        return;
    }

    // Mongoose duplicate key error
    if ((error as any).code === 11000) {
        const field = Object.keys((error as any).keyValue)[0];
        res.status(409).json({
            success: false,
            statusCode: 409,
            message: `${field} already exists`,
        });
        return;
    }

    // Mongoose cast error (invalid ObjectId)
    if (error.name === 'CastError') {
        res.status(400).json({
            success: false,
            statusCode: 400,
            message: 'Invalid ID format',
        });
        return;
    }

    // Default error
    res.status(500).json({
        success: false,
        statusCode: 500,
        message: 'Internal Server Error',
    });
};
