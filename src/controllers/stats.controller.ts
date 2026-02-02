import { Request, Response, NextFunction } from 'express';
import BookModel from '../models/book.model';
import UserModel from '../models/user.model';
import { ApiResponse } from '../utils/apiResponse';

class StatsController {
    /**
     * Get dashboard statistics
     * Returns counts of books, users, and other useful metrics
     */
    async getStats(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const [
                totalBooks,
                totalUsers,
                booksInStock,
                booksOutOfStock,
                genreStats,
            ] = await Promise.all([
                BookModel.countDocuments(),
                UserModel.countDocuments(),
                BookModel.countDocuments({ inStock: true }),
                BookModel.countDocuments({ inStock: false }),
                BookModel.aggregate([
                    { $group: { _id: '$genre', count: { $sum: 1 } } },
                    { $sort: { count: -1 } },
                ]),
            ]);

            const stats = {
                overview: {
                    totalBooks,
                    totalUsers,
                    booksInStock,
                    booksOutOfStock,
                },
                booksByGenre: genreStats.map((g) => ({
                    genre: g._id,
                    count: g.count,
                })),
                lastUpdated: new Date().toISOString(),
            };

            res.status(200).json(ApiResponse.success(stats, 'Statistics retrieved successfully'));
        } catch (error) {
            next(error);
        }
    }

    /**
     * Get top rated authors by book count
     */
    async getTopAuthors(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const limit = parseInt(req.query.limit as string) || 10;

            const topAuthors = await BookModel.aggregate([
                { $group: { _id: '$author', bookCount: { $sum: 1 }, avgPrice: { $avg: '$price' } } },
                { $sort: { bookCount: -1 } },
                { $limit: limit },
                { $project: { author: '$_id', bookCount: 1, avgPrice: { $round: ['$avgPrice', 2] }, _id: 0 } },
            ]);

            res.status(200).json(ApiResponse.success(topAuthors, 'Top authors retrieved successfully'));
        } catch (error) {
            next(error);
        }
    }
}

export default new StatsController();
