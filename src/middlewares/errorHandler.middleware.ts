import { Request, Response, NextFunction } from 'express';
import { errorResponse } from '@/utils';

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error(err);

  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern || {})[0];
    const fieldName = field.charAt(0).toUpperCase() + field.slice(1);
    return res.status(400).json(errorResponse(`${fieldName} already exists`, null, 400));
  }
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';
  return res.status(statusCode).json(errorResponse(message, err.errors, statusCode));
};
