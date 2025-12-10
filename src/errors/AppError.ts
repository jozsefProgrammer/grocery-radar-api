export class AppError extends Error {
    statusCode: number;
    details?: unknown;
    
    constructor(message: string, statusCode = 500, details?: unknown) {
        super(message);
        this.statusCode = statusCode;
        this.details = details;

        // Fijar el prototipo correctamente (necesario al extender Error en TS)
        Object.setPrototypeOf(this, new.target.prototype);

        // Opcional, ayuda en stack traces
        if (Error.captureStackTrace) {
            Error.captureStackTrace(this, this.constructor);
        }
    }
}