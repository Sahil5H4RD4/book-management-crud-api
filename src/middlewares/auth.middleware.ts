import { Request, Response, NextFunction } from 'express';
import authService from '../services/auth.service';
import { ApiError } from '../utils/apiError';

export const authMiddleware = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            throw ApiError.unauthorized('No token provided');
        }

        const token = authHeader.split(' ')[1];
        const decoded = authService.verifyToken(token);

        // Attach user info to request
        (req as any).user = decoded;

        next();
    } catch (error) {
        next(error);
    }
};

export const adminMiddleware = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const user = (req as any).user;

        if (!user || user.role !== 'admin') {
            throw ApiError.forbidden('Admin access required');
        }

        next();
    } catch (error) {
        next(error);
    }
};
