import { body, validationResult } from 'express-validator';
import { Request, Response, NextFunction } from 'express';

// Validation result handler
export const validate = (req: Request, res: Response, next: NextFunction): void => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        res.status(400).json({
            success: false,
            statusCode: 400,
            message: 'Validation failed',
            errors: errors.array().map((err) => ({
                field: (err as any).path,
                message: err.msg,
            })),
        });
        return;
    }
    next();
};

// Book validation rules
export const createBookValidation = [
    body('title')
        .trim()
        .notEmpty().withMessage('Title is required')
        .isLength({ max: 200 }).withMessage('Title cannot exceed 200 characters'),
    body('author')
        .trim()
        .notEmpty().withMessage('Author is required')
        .isLength({ max: 100 }).withMessage('Author cannot exceed 100 characters'),
    body('isbn')
        .trim()
        .notEmpty().withMessage('ISBN is required'),
    body('genre')
        .trim()
        .notEmpty().withMessage('Genre is required')
        .isIn(['Fiction', 'Non-Fiction', 'Mystery', 'Thriller', 'Romance', 'Science Fiction', 'Fantasy', 'Biography', 'History', 'Self-Help', 'Technical', 'Other'])
        .withMessage('Invalid genre'),
    body('publishedYear')
        .isInt({ min: 1000, max: new Date().getFullYear() })
        .withMessage(`Published year must be between 1000 and ${new Date().getFullYear()}`),
    body('price')
        .isFloat({ min: 0 }).withMessage('Price must be a positive number'),
    body('pages')
        .optional()
        .isInt({ min: 1 }).withMessage('Pages must be at least 1'),
    body('description')
        .optional()
        .isLength({ max: 2000 }).withMessage('Description cannot exceed 2000 characters'),
    body('inStock')
        .optional()
        .isBoolean().withMessage('inStock must be a boolean'),
];

export const updateBookValidation = [
    body('title')
        .optional()
        .trim()
        .isLength({ max: 200 }).withMessage('Title cannot exceed 200 characters'),
    body('author')
        .optional()
        .trim()
        .isLength({ max: 100 }).withMessage('Author cannot exceed 100 characters'),
    body('isbn')
        .optional()
        .trim(),
    body('genre')
        .optional()
        .trim()
        .isIn(['Fiction', 'Non-Fiction', 'Mystery', 'Thriller', 'Romance', 'Science Fiction', 'Fantasy', 'Biography', 'History', 'Self-Help', 'Technical', 'Other'])
        .withMessage('Invalid genre'),
    body('publishedYear')
        .optional()
        .isInt({ min: 1000, max: new Date().getFullYear() })
        .withMessage(`Published year must be between 1000 and ${new Date().getFullYear()}`),
    body('price')
        .optional()
        .isFloat({ min: 0 }).withMessage('Price must be a positive number'),
    body('pages')
        .optional()
        .isInt({ min: 1 }).withMessage('Pages must be at least 1'),
    body('description')
        .optional()
        .isLength({ max: 2000 }).withMessage('Description cannot exceed 2000 characters'),
    body('inStock')
        .optional()
        .isBoolean().withMessage('inStock must be a boolean'),
];

// Auth validation rules
export const registerValidation = [
    body('name')
        .trim()
        .notEmpty().withMessage('Name is required')
        .isLength({ min: 2, max: 50 }).withMessage('Name must be between 2 and 50 characters'),
    body('email')
        .trim()
        .notEmpty().withMessage('Email is required')
        .isEmail().withMessage('Please provide a valid email'),
    body('password')
        .notEmpty().withMessage('Password is required')
        .isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
];

export const loginValidation = [
    body('email')
        .trim()
        .notEmpty().withMessage('Email is required')
        .isEmail().withMessage('Please provide a valid email'),
    body('password')
        .notEmpty().withMessage('Password is required'),
];
