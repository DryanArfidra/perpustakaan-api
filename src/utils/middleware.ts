import { Request, Response, NextFunction } from 'express';
import { v4 as uuidv4 } from 'uuid';

export interface CustomRequest extends Request {
  requestId?: string;
  startTime?: number;
}

// Middleware 1: X-Request-ID
export const requestIdMiddleware = (
  req: CustomRequest,
  res: Response,
  next: NextFunction
): void => {
  const requestId = req.headers['x-request-id'] as string || uuidv4();
  req.requestId = requestId;
  res.setHeader('X-Request-ID', requestId);
  next();
};

// Middleware 2: Hitung Waktu Proses
export const timingMiddleware = (
  req: CustomRequest,
  res: Response,
  next: NextFunction
): void => {
  req.startTime = Date.now();
  
  res.on('finish', () => {
    const duration = Date.now() - (req.startTime || 0);
    console.log(`${req.method} ${req.originalUrl} - ${duration}ms - Request-ID: ${req.requestId}`);
  });
  
  next();
};

// Async Handler
export const asyncHandler = (
  fn: (req: Request, res: Response, next: NextFunction) => Promise<any>
) => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};