import { Router } from 'express';
import bookController from '../controllers/book.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import { createBookValidation, updateBookValidation, validate } from '../middlewares/validation.middleware';
import { Routes } from '../interfaces/route.interface';

class BookRoutes implements Routes {
    public path = '/api/books';
    public router = Router();

    constructor() {
        this.initializeRoutes();
    }

    private initializeRoutes(): void {
        // All book routes are protected
        this.router.use(this.path, authMiddleware);

        // GET /api/books - Get all books with pagination, search, filter, sort
        this.router.get(this.path, bookController.getAllBooks);

        // GET /api/books/genre/:genre - Get books by genre
        this.router.get(`${this.path}/genre/:genre`, bookController.getBooksByGenre);

        // GET /api/books/author/:author - Get books by author
        this.router.get(`${this.path}/author/:author`, bookController.getBooksByAuthor);

        // GET /api/books/:id - Get single book
        this.router.get(`${this.path}/:id`, bookController.getBookById);

        // POST /api/books - Create new book
        this.router.post(
            this.path,
            createBookValidation,
            validate,
            bookController.createBook
        );

        // PUT /api/books/:id - Update book
        this.router.put(
            `${this.path}/:id`,
            updateBookValidation,
            validate,
            bookController.updateBook
        );

        // DELETE /api/books/:id - Delete book
        this.router.delete(`${this.path}/:id`, bookController.deleteBook);
    }
}

export default BookRoutes;
