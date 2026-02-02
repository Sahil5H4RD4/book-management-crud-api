import { Router } from 'express';
import statsController from '../controllers/stats.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import { Routes } from '../interfaces/route.interface';

class StatsRoutes implements Routes {
    public path = '/api/stats';
    public router = Router();

    constructor() {
        this.initializeRoutes();
    }

    private initializeRoutes(): void {
        // All stats routes are protected
        this.router.use(this.path, authMiddleware);

        // GET /api/stats - Get dashboard statistics
        this.router.get(this.path, statsController.getStats);

        // GET /api/stats/top-authors - Get top authors by book count
        this.router.get(`${this.path}/top-authors`, statsController.getTopAuthors);
    }
}

export default StatsRoutes;
