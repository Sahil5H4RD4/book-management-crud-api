import bookRepository from '../repositories/book.repository';
import { IBook, IBookDocument, BookQueryParams, PaginatedResult } from '../interfaces/book.interface';
import { ApiError } from '../utils/apiError';
import { Types } from 'mongoose';

class BookService {
    async createBook(bookData: IBook, userId: string): Promise<IBookDocument> {
        // Check if ISBN already exists
        const existingBook = await bookRepository.findByIsbn(bookData.isbn);
        if (existingBook) {
            throw ApiError.conflict(`Book with ISBN ${bookData.isbn} already exists`);
        }

        // Create book with user reference
        const book = await bookRepository.create({
            ...bookData,
            createdBy: new Types.ObjectId(userId),
        });

        return book;
    }

    async getBookById(id: string): Promise<IBookDocument> {
        if (!Types.ObjectId.isValid(id)) {
            throw ApiError.badRequest('Invalid book ID format');
        }

        const book = await bookRepository.findById(id);
        if (!book) {
            throw ApiError.notFound(`Book with ID ${id} not found`);
        }

        return book;
    }

    async getAllBooks(params: BookQueryParams): Promise<PaginatedResult<IBookDocument>> {
        // Validate pagination parameters
        if (params.page && params.page < 1) {
            throw ApiError.badRequest('Page number must be at least 1');
        }
        if (params.limit && (params.limit < 1 || params.limit > 100)) {
            throw ApiError.badRequest('Limit must be between 1 and 100');
        }

        return bookRepository.findWithPagination(params);
    }

    async updateBook(id: string, updateData: Partial<IBook>): Promise<IBookDocument> {
        if (!Types.ObjectId.isValid(id)) {
            throw ApiError.badRequest('Invalid book ID format');
        }

        // If updating ISBN, check it doesn't conflict with another book
        if (updateData.isbn) {
            const existingBook = await bookRepository.findByIsbn(updateData.isbn);
            if (existingBook && (existingBook as any)._id.toString() !== id) {
                throw ApiError.conflict(`Book with ISBN ${updateData.isbn} already exists`);
            }
        }

        const book = await bookRepository.update(id, updateData);
        if (!book) {
            throw ApiError.notFound(`Book with ID ${id} not found`);
        }

        return book;
    }

    async deleteBook(id: string): Promise<void> {
        if (!Types.ObjectId.isValid(id)) {
            throw ApiError.badRequest('Invalid book ID format');
        }

        const book = await bookRepository.delete(id);
        if (!book) {
            throw ApiError.notFound(`Book with ID ${id} not found`);
        }
    }

    async getBooksByGenre(genre: string): Promise<IBookDocument[]> {
        return bookRepository.findByGenre(genre);
    }

    async getBooksByAuthor(author: string): Promise<IBookDocument[]> {
        return bookRepository.findByAuthor(author);
    }
}

export default new BookService();
