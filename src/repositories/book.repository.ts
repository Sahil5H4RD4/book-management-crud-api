import { BaseRepository } from './base.repository';
import BookModel from '../models/book.model';
import { IBookDocument, BookQueryParams, PaginatedResult } from '../interfaces/book.interface';

class BookRepository extends BaseRepository<IBookDocument> {
    constructor() {
        super(BookModel);
    }

    async findWithPagination(params: BookQueryParams): Promise<PaginatedResult<IBookDocument>> {
        const {
            page = 1,
            limit = 10,
            search,
            genre,
            author,
            sortBy = 'createdAt',
            order = 'desc',
            minPrice,
            maxPrice,
            inStock,
        } = params;

        // Build filter query
        const filter: Record<string, any> = {};

        // Text search
        if (search) {
            filter.$or = [
                { title: { $regex: search, $options: 'i' } },
                { author: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } },
            ];
        }

        // Filter by genre
        if (genre) {
            filter.genre = genre;
        }

        // Filter by author
        if (author) {
            filter.author = { $regex: author, $options: 'i' };
        }

        // Price range filter
        if (minPrice !== undefined || maxPrice !== undefined) {
            filter.price = {};
            if (minPrice !== undefined) filter.price.$gte = minPrice;
            if (maxPrice !== undefined) filter.price.$lte = maxPrice;
        }

        // In stock filter
        if (inStock !== undefined) {
            filter.inStock = inStock;
        }

        // Build sort object
        const sortOrder = order === 'asc' ? 1 : -1;
        const sort: Record<string, 1 | -1> = { [sortBy]: sortOrder };

        // Calculate pagination
        const skip = (page - 1) * limit;
        const totalItems = await this.count(filter);
        const totalPages = Math.ceil(totalItems / limit);

        // Execute query
        const data = await this.model
            .find(filter)
            .sort(sort)
            .skip(skip)
            .limit(limit)
            .populate('createdBy', 'name email')
            .exec();

        return {
            data,
            pagination: {
                currentPage: page,
                totalPages,
                totalItems,
                itemsPerPage: limit,
                hasNextPage: page < totalPages,
                hasPrevPage: page > 1,
            },
        };
    }

    async findByIsbn(isbn: string): Promise<IBookDocument | null> {
        return this.findOne({ isbn });
    }

    async findByGenre(genre: string): Promise<IBookDocument[]> {
        return this.findAll({ genre });
    }

    async findByAuthor(author: string): Promise<IBookDocument[]> {
        return this.model.find({ author: { $regex: author, $options: 'i' } }).exec();
    }
}

export default new BookRepository();
