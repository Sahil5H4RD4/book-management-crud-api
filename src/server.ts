import 'dotenv/config';
import App from './app';
import BookRoutes from './routes/book.route';
import AuthRoutes from './routes/auth.route';

// Initialize routes
const routes = [
    new AuthRoutes(),
    new BookRoutes(),
];

// Create and start application
const app = new App(routes);
app.startServer();