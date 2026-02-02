/**
 * Application Constants
 * Centralized configuration values used throughout the application
 */

export const APP_CONSTANTS = {
    // Pagination defaults
    PAGINATION: {
        DEFAULT_PAGE: 1,
        DEFAULT_LIMIT: 10,
        MAX_LIMIT: 100,
    },

    // JWT configuration
    JWT: {
        DEFAULT_EXPIRES_IN: '7d',
        ALGORITHM: 'HS256' as const,
    },

    // API versioning
    API: {
        VERSION: 'v1',
        PREFIX: '/api',
    },

    // Rate limiting (can be used with express-rate-limit)
    RATE_LIMIT: {
        WINDOW_MS: 15 * 60 * 1000, // 15 minutes
        MAX_REQUESTS: 100,
    },

    // Book genres
    GENRES: [
        'Fiction',
        'Non-Fiction',
        'Mystery',
        'Thriller',
        'Romance',
        'Science Fiction',
        'Fantasy',
        'Biography',
        'History',
        'Self-Help',
        'Technical',
        'Other',
    ] as const,

    // User roles
    ROLES: {
        USER: 'user',
        ADMIN: 'admin',
    } as const,

    // HTTP status codes
    HTTP_STATUS: {
        OK: 200,
        CREATED: 201,
        NO_CONTENT: 204,
        BAD_REQUEST: 400,
        UNAUTHORIZED: 401,
        FORBIDDEN: 403,
        NOT_FOUND: 404,
        CONFLICT: 409,
        INTERNAL_ERROR: 500,
    } as const,
};

export type Genre = typeof APP_CONSTANTS.GENRES[number];
export type Role = typeof APP_CONSTANTS.ROLES[keyof typeof APP_CONSTANTS.ROLES];
