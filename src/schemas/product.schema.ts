import { z, ZodObject, ZodString } from 'zod';

const objectIdSchema = z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid ID format');

export const createProductSchema = z.object({
  body: z.object({
    name: z.string().min(1, 'Product name is required').max(200),
    description: z.string().trim().max(100).optional(),
    price: z.coerce.number().min(0),
    stock: z.coerce.number().int().min(0),
    categoryId: objectIdSchema,
  }),
});

export const updateProductSchema = z.object({
  params: z.object({
    id: objectIdSchema,
  }),
  body: z.object({
    name: z.string().min(1, 'Product name is required').max(200).optional(),
    description: z.string().trim().max(100).optional(),
    price: z.coerce.number().min(0).optional(),
    stock: z.coerce.number().int().min(0).optional(),
    categoryId: objectIdSchema.optional(),
  }),
});

export const getProductSchema = z.object({
  params: z.object({
    id: objectIdSchema,
  }),
});

export const queryProductSchema = z.object({
  query: z.object({
    page: z.coerce.number().min(1),
    limit: z.coerce.number().min(1).max(500),
    search: z.string().trim().optional(),
  }),
});
