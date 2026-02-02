import { Document, Model, Types } from 'mongoose';

export interface IBook {
    title: string;
    author: string;
    isbn: string;
    genre: string;
    publishedYear: number;
    pages?: number;
    description?: string;
    price: number;
    inStock: boolean;
    createdBy: Types.ObjectId;
    createdAt?: Date;
    updatedAt?: Date;
}

export interface IBookDocument extends IBook, Document { }

export interface IBookModel extends Model<IBookDocument> { }

export interface BookQueryParams {
    page?: number;
    limit?: number;
    search?: string;
    genre?: string;
    author?: string;
    sortBy?: string;
    order?: 'asc' | 'desc';
    minPrice?: number;
    maxPrice?: number;
    inStock?: boolean;
}

export interface PaginatedResult<T> {
    data: T[];
    pagination: {
        currentPage: number;
        totalPages: number;
        totalItems: number;
        itemsPerPage: number;
        hasNextPage: boolean;
        hasPrevPage: boolean;
    };
}
