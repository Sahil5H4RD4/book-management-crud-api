import express from 'express';
import { Routes } from './interfaces/route.interface';
import database from './config/database';
import { errorMiddleware } from './middlewares/error.middleware';

class App {
    public app: express.Application;
    public port: string | number;

    constructor(routes: Routes[]) {
        this.app = express();
        this.port = process.env.PORT || 8080;

        this.initializeMiddlewares();
        this.initializeRoutes(routes);
        this.initializeErrorHandling();
    }

    public async startServer(): Promise<void> {
        await database.connect();

        this.app.listen(this.port, () => {
            console.log(`🚀 Server running on http://localhost:${this.port}`);
            console.log(`📚 Book API: http://localhost:${this.port}/api/books`);
            console.log(`🔐 Auth API: http://localhost:${this.port}/api/auth`);
        });
    }

    private initializeMiddlewares(): void {
        this.app.use(express.json());
        this.app.use(express.urlencoded({ extended: true }));

        // CORS headers
        this.app.use((req, res, next) => {
            res.header('Access-Control-Allow-Origin', '*');
            res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
            res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
            if (req.method === 'OPTIONS') {
                res.sendStatus(200);
                return;
            }
            next();
        });

        // Health check endpoint
        this.app.get('/health', (req, res) => {
            res.json({ status: 'OK', timestamp: new Date().toISOString() });
        });
    }

    private initializeRoutes(routes: Routes[]): void {
        routes.forEach((route) => {
            this.app.use('/', route.router);
        });
    }

    private initializeErrorHandling(): void {
        // 404 handler
        this.app.use((req, res) => {
            res.status(404).json({
                success: false,
                statusCode: 404,
                message: `Route ${req.method} ${req.url} not found`,
            });
        });

        // Error handler
        this.app.use(errorMiddleware);
    }
}

export default App;