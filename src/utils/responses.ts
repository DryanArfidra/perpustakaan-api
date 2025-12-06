import { Response } from 'express';

export interface SuccessResponse {
  success: boolean;
  message: string;
  data?: any;
  meta?: {
    total?: number;
    page?: number;
    limit?: number;
    sort?: string;
    search_result?: any;
  };
}

export interface ErrorResponse {
  success: boolean;
  message: string;
  errors?: Array<{ field: string; message: string }>;
  error_code?: string;
}

export const successResponse = (
  res: Response,
  message: string,
  data?: any,
  meta?: SuccessResponse['meta'],
  statusCode: number = 200
): Response => {
  const response: SuccessResponse = {
    success: true,
    message,
  };

  if (data !== undefined) {
    response.data = data;
  }

  if (meta !== undefined) {
    response.meta = meta;
  }

  return res.status(statusCode).json(response);
};

export const errorResponse = (
  res: Response,
  message: string,
  errors?: Array<{ field: string; message: string }>,
  error_code?: string,
  statusCode: number = 400
): Response => {
  const response: ErrorResponse = {
    success: false,
    message,
  };

  if (errors !== undefined) {
    response.errors = errors;
  }

  if (error_code !== undefined) {
    response.error_code = error_code;
  }

  return res.status(statusCode).json(response);
};