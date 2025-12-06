import express, { Application, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { BookRoutes } from './routes/book.routes';
import { MemberRoutes } from './routes/member.routes';
import { requestIdMiddleware, timingMiddleware, CustomRequest } from './utils/middleware';
import { errorResponse } from './utils/responses';

export class App {
  public app: Application;
  private bookRoutes: BookRoutes;
  private memberRoutes: MemberRoutes;

  constructor() {
    this.app = express();
    this.bookRoutes = new BookRoutes();
    this.memberRoutes = new MemberRoutes();
    this.initializeMiddlewares();
    this.initializeRoutes();
    this.initializeErrorHandling();
  }

  private initializeMiddlewares(): void {
    // Security
    this.app.use(helmet());
    
    // CORS
    this.app.use(cors());
    
    // Request parsing
    this.app.use(express.json());
    this.app.use(express.urlencoded({ extended: true }));
    
    // Custom middleware
    this.app.use(requestIdMiddleware);
    this.app.use(timingMiddleware);
    
    // Logging
    this.app.use(morgan(':method :url :status :response-time ms - :res[x-request-id]'));
  }

  private initializeRoutes(): void {
    // Health check
    this.app.get('/api/health', (req: Request, res: Response) => {
      res.json({ 
        success: true, 
        message: 'API is running',
        timestamp: new Date().toISOString()
      });
    });

    // API Routes
    this.app.use('/api/books', this.bookRoutes.getRouter());
    this.app.use('/api/members', this.memberRoutes.getRouter());
  }

  private initializeErrorHandling(): void {
    // 404 Handler
    this.app.use((req: Request, res: Response) => {
      errorResponse(
        res,
        'Route not found',
        undefined,
        'NOT_FOUND',
        404
      );
    });

    // Global Error Handler
    this.app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
      console.error('Error:', {
        message: err.message,
        stack: err.stack,
        requestId: (req as CustomRequest).requestId
      });

      // Handle specific error types
      if (err.name === 'ValidationError') {
        return errorResponse(
          res,
          'Validation error',
          [{ field: 'general', message: err.message }],
          'VALIDATION_ERROR',
          400
        );
      }

      if (err.message === 'Book not found' || err.message === 'Member not found') {
        return errorResponse(
          res,
          err.message,
          undefined,
          'NOT_FOUND',
          404
        );
      }

      if (err.message === 'ISBN already exists' || err.message === 'Email already registered') {
        return errorResponse(
          res,
          err.message,
          undefined,
          'DUPLICATE_ENTRY',
          409
        );
      }

      // Default error
      errorResponse(
        res,
        'Internal server error',
        undefined,
        'INTERNAL_SERVER_ERROR',
        500
      );
    });
  }

  public getApp(): Application {
    return this.app;
  }
}