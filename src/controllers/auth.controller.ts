import { Request, Response, NextFunction } from 'express';
import authService from '../services/auth.service';
import { ApiResponse } from '../utils/apiResponse';

class AuthController {
    async register(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const { name, email, password } = req.body;
            const result = await authService.register({ name, email, password });
            res.status(201).json(ApiResponse.created(result, 'User registered successfully'));
        } catch (error) {
            next(error);
        }
    }

    async login(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const { email, password } = req.body;
            const result = await authService.login({ email, password });
            res.status(200).json(ApiResponse.success(result, 'Login successful'));
        } catch (error) {
            next(error);
        }
    }
}

export default new AuthController();
