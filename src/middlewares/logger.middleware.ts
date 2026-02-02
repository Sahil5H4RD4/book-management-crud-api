import { Request, Response, NextFunction } from 'express';
import Logger from '../utils/logger';

/**
 * Request logging middleware
 * Logs all incoming HTTP requests with method, path, and response time
 */
export const requestLogger = (req: Request, res: Response, next: NextFunction): void => {
    const startTime = Date.now();

    // Log when response finishes
    res.on('finish', () => {
        const duration = Date.now() - startTime;
        Logger.request(req.method, req.path, res.statusCode, duration);
    });

    next();
};

/**
 * Not found (404) handler middleware
 */
export const notFoundHandler = (req: Request, res: Response): void => {
    res.status(404).json({
        success: false,
        statusCode: 404,
        message: `Route ${req.method} ${req.url} not found`,
        timestamp: new Date().toISOString(),
    });
};
