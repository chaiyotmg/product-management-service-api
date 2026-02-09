import { Request as ExpressRequest, Response as ExpressResponse, NextFunction } from 'express';
import { ZodError, ZodObject } from 'zod';
import { Request } from '@/types';

export const validate = (schema: ZodObject<any>) => async (req: ExpressRequest, res: ExpressResponse, next: NextFunction) => {
  try {
    const validatedData = await schema.parseAsync({
      body: req.body,
      query: req.query,
      params: req.params,
    });

    (req as Request<any>).dto = validatedData;

    next();
  } catch (error) {
    if (error instanceof ZodError) {
      return res.status(400).json({
        success: false,
        message: 'Validation Error',
        errors: error.issues.map((err) => ({
          path: err.path.join('.'),
          message: err.message,
        })),
      });
    }
    next(error);
  }
};
