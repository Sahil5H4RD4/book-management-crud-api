export class ApiResponse<T> {
    public success: boolean;
    public statusCode: number;
    public message: string;
    public data?: T;

    constructor(statusCode: number, message: string, data?: T) {
        this.success = statusCode < 400;
        this.statusCode = statusCode;
        this.message = message;
        this.data = data;
    }

    static success<T>(data: T, message: string = 'Success'): ApiResponse<T> {
        return new ApiResponse(200, message, data);
    }

    static created<T>(data: T, message: string = 'Created successfully'): ApiResponse<T> {
        return new ApiResponse(201, message, data);
    }

    static noContent(message: string = 'Deleted successfully'): ApiResponse<null> {
        return new ApiResponse(200, message);
    }
}
