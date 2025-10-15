import { Response } from 'express';
import { logger } from './logger';

interface ErrorResponse {
    success: boolean;
    message: string;
    status?: number;
    data?: unknown;
}

class ErrorHandler {
    public static handle(res: Response, error: unknown, context: string): void {
        const message = error instanceof Error ? error.message : 'Unknown error';
        logger.error(`Error during ${context}:`, error);
        res.status(500).json({
            success: false,
            message: process.env['NODE_ENV'] === 'production'
                ? 'Internal server error'
                : `Internal server error: ${message}`
        });
    }

    public static handleValidation(res: Response, message: string): void {
        logger.warn(`Validation error: ${message}`);
        res.status(400).json({
            success: false,
            message
        });
    }

    public static async handleOperation<T>(
        operation: () => Promise<T>,
        context: string
    ): Promise<T> {
        try {
            const result = await operation();
            if (result === null) {
                throw new Error(`Operation failed`);
            }
            logger.debug(`${context} completed successfully`);
            return result;
        } catch (error) {
            logger.error(`${context} failed:`, error);
            throw error;
        }
    }

    public static createErrorResponse(
        message: string,
        status: number = 500,
        data?: unknown
    ): ErrorResponse {
        logger.error(`Error Response: ${message}`);
        return {
            success: false,
            message,
            status,
            data
        };
    }
}

export default ErrorHandler;
