import { Request, Response, NextFunction } from 'express';
import bookService from '../services/book.service';
import { BookQueryParams } from '../interfaces/book.interface';
import { ApiResponse } from '../utils/apiResponse';

class BookController {
    async createBook(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const userId = (req as any).user.userId;
            const book = await bookService.createBook(req.body, userId);
            res.status(201).json(ApiResponse.created(book, 'Book created successfully'));
        } catch (error) {
            next(error);
        }
    }

    async getBookById(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const id = req.params.id as string;
            const book = await bookService.getBookById(id);
            res.status(200).json(ApiResponse.success(book, 'Book retrieved successfully'));
        } catch (error) {
            next(error);
        }
    }

    async getAllBooks(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const params: BookQueryParams = {
                page: parseInt(req.query.page as string) || 1,
                limit: parseInt(req.query.limit as string) || 10,
                search: req.query.search as string,
                genre: req.query.genre as string,
                author: req.query.author as string,
                sortBy: (req.query.sortBy as string) || 'createdAt',
                order: (req.query.order as 'asc' | 'desc') || 'desc',
                minPrice: req.query.minPrice ? parseFloat(req.query.minPrice as string) : undefined,
                maxPrice: req.query.maxPrice ? parseFloat(req.query.maxPrice as string) : undefined,
                inStock: req.query.inStock === 'true' ? true : req.query.inStock === 'false' ? false : undefined,
            };

            const result = await bookService.getAllBooks(params);
            res.status(200).json(ApiResponse.success(result, 'Books retrieved successfully'));
        } catch (error) {
            next(error);
        }
    }

    async updateBook(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const id = req.params.id as string;
            const book = await bookService.updateBook(id, req.body);
            res.status(200).json(ApiResponse.success(book, 'Book updated successfully'));
        } catch (error) {
            next(error);
        }
    }

    async deleteBook(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const id = req.params.id as string;
            await bookService.deleteBook(id);
            res.status(200).json(ApiResponse.noContent('Book deleted successfully'));
        } catch (error) {
            next(error);
        }
    }

    async getBooksByGenre(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const genre = req.params.genre as string;
            const books = await bookService.getBooksByGenre(genre);
            res.status(200).json(ApiResponse.success(books, 'Books retrieved successfully'));
        } catch (error) {
            next(error);
        }
    }

    async getBooksByAuthor(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const author = req.params.author as string;
            const books = await bookService.getBooksByAuthor(author);
            res.status(200).json(ApiResponse.success(books, 'Books retrieved successfully'));
        } catch (error) {
            next(error);
        }
    }
}

export default new BookController();
