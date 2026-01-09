import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Request, Response } from 'express';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    let message: string | object;
    if (exception instanceof HttpException) {
      message = exception.getResponse();
    } else {
      // In development, show the actual error for debugging
      const isDevelopment = process.env.NODE_ENV === 'development';
      const errorMessage =
        exception instanceof Error
          ? exception.message
          : 'Internal server error';
      const errorStack =
        exception instanceof Error && isDevelopment ? exception.stack : undefined;

      message = {
        message: errorMessage,
        ...(errorStack && { stack: errorStack }),
      };
    }

    response.status(status).json({
      statusCode: status,
      timestamp: new Date().toISOString(),
      path: request.url,
      message: typeof message === 'string' ? message : (message as any).message || message,
      ...(process.env.NODE_ENV === 'development' &&
        exception instanceof Error && {
          error: exception.message,
          stack: exception.stack,
        }),
    });
  }
}
