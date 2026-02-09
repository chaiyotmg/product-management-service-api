import { z, ZodObject, ZodString } from 'zod';

const objectIdSchema = z.string().trim().regex(/^[0-9a-fA-F]{24}$/, 'Invalid ID format');

export const createCategorySchema = z.object({
  body: z.object({
    name: z.string().trim().min(1, 'Category name is required').max(100),
    description: z.string().trim().max(100).optional(),
  }),
});

export const updateCategorySchema = z.object({
  params: z.object({
    id: objectIdSchema,
  }),
  body: z.object({
    name: z.string().trim().min(1, 'Category name is required').max(100),
    description: z.string().trim().max(100).optional(),
  }),
});

export const getCategorySchema = z.object({
  params: z.object({
    id: objectIdSchema,
  }),
});

export const queryCategorySchema = z.object({
  query: z.object({
    page: z.coerce.number().min(1),
    limit: z.coerce.number().min(1).max(500),
    search: z.string().trim().optional(),
  }),
});
