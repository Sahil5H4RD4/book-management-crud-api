import { Router } from 'express';
import authController from '../controllers/auth.controller';
import { registerValidation, loginValidation, validate } from '../middlewares/validation.middleware';
import { Routes } from '../interfaces/route.interface';

class AuthRoutes implements Routes {
    public path = '/api/auth';
    public router = Router();

    constructor() {
        this.initializeRoutes();
    }

    private initializeRoutes(): void {
        // POST /api/auth/register - Register new user
        this.router.post(
            `${this.path}/register`,
            registerValidation,
            validate,
            authController.register
        );

        // POST /api/auth/login - Login user
        this.router.post(
            `${this.path}/login`,
            loginValidation,
            validate,
            authController.login
        );
    }
}

export default AuthRoutes;
