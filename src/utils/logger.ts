/**
 * Logger utility class for consistent logging throughout the application
 * Provides different log levels: info, warn, error, debug
 */
class Logger {
    private static formatMessage(level: string, message: string, meta?: object): string {
        const timestamp = new Date().toISOString();
        const metaStr = meta ? ` ${JSON.stringify(meta)}` : '';
        return `[${timestamp}] [${level.toUpperCase()}] ${message}${metaStr}`;
    }

    /**
     * Log informational messages
     */
    static info(message: string, meta?: object): void {
        console.log(this.formatMessage('info', message, meta));
    }

    /**
     * Log warning messages
     */
    static warn(message: string, meta?: object): void {
        console.warn(this.formatMessage('warn', message, meta));
    }

    /**
     * Log error messages
     */
    static error(message: string, error?: Error | unknown, meta?: object): void {
        const errorMeta = error instanceof Error
            ? { ...meta, error: error.message, stack: error.stack }
            : { ...meta, error: String(error) };
        console.error(this.formatMessage('error', message, errorMeta));
    }

    /**
     * Log debug messages (only in development)
     */
    static debug(message: string, meta?: object): void {
        if (process.env.NODE_ENV !== 'production') {
            console.debug(this.formatMessage('debug', message, meta));
        }
    }

    /**
     * Log HTTP request details
     */
    static request(method: string, path: string, statusCode: number, duration: number): void {
        const level = statusCode >= 500 ? 'error' : statusCode >= 400 ? 'warn' : 'info';
        console.log(this.formatMessage(level, `${method} ${path}`, { statusCode, duration: `${duration}ms` }));
    }
}

export default Logger;
