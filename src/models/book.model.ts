import { Schema, model } from 'mongoose';
import { IBookDocument, IBookModel } from '../interfaces/book.interface';

const bookSchema = new Schema<IBookDocument>(
    {
        title: {
            type: String,
            required: [true, 'Title is required'],
            trim: true,
            maxlength: [200, 'Title cannot exceed 200 characters'],
        },
        author: {
            type: String,
            required: [true, 'Author is required'],
            trim: true,
            maxlength: [100, 'Author name cannot exceed 100 characters'],
        },
        isbn: {
            type: String,
            required: [true, 'ISBN is required'],
            unique: true,
            trim: true,
        },
        genre: {
            type: String,
            required: [true, 'Genre is required'],
            trim: true,
            enum: {
                values: ['Fiction', 'Non-Fiction', 'Mystery', 'Thriller', 'Romance', 'Science Fiction', 'Fantasy', 'Biography', 'History', 'Self-Help', 'Technical', 'Other'],
                message: '{VALUE} is not a valid genre',
            },
        },
        publishedYear: {
            type: Number,
            required: [true, 'Published year is required'],
            min: [1000, 'Published year must be at least 1000'],
            max: [new Date().getFullYear(), 'Published year cannot be in the future'],
        },
        pages: {
            type: Number,
            min: [1, 'Pages must be at least 1'],
        },
        description: {
            type: String,
            maxlength: [2000, 'Description cannot exceed 2000 characters'],
        },
        price: {
            type: Number,
            required: [true, 'Price is required'],
            min: [0, 'Price cannot be negative'],
        },
        inStock: {
            type: Boolean,
            default: true,
        },
        createdBy: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
    },
    {
        timestamps: true,
        toJSON: { virtuals: true },
        toObject: { virtuals: true },
    }
);

// Create text index for search functionality
bookSchema.index({ title: 'text', author: 'text', description: 'text' });

// Index for common queries
bookSchema.index({ genre: 1 });
bookSchema.index({ author: 1 });
bookSchema.index({ publishedYear: -1 });
bookSchema.index({ price: 1 });

const BookModel = model<IBookDocument, IBookModel>('Book', bookSchema);

export default BookModel;
