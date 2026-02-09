import { z } from 'zod';
import {
    createCategorySchema,
    updateCategorySchema,
    getCategorySchema,
    queryCategorySchema
} from '@/schemas/category.schema';

export type CreateCategoryDto = z.infer<typeof createCategorySchema>['body'];
export type UpdateCategoryDto = z.infer<typeof updateCategorySchema>['body'];
export type CategoryIdDto = z.infer<typeof getCategorySchema>['params'];
export type CategoryQueryDto = z.infer<typeof queryCategorySchema>['query'];
