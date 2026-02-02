import 'dotenv/config';
import App from './app';
import BookRoutes from './routes/book.route';
import AuthRoutes from './routes/auth.route';
import StatsRoutes from './routes/stats.route';

// Initialize routes
const routes = [
    new AuthRoutes(),
    new BookRoutes(),
    new StatsRoutes(),
];

// Create and start application
const app = new App(routes);
app.startServer();