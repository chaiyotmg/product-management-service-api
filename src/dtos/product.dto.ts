import { z } from 'zod';
import {
    createProductSchema,
    updateProductSchema,
    getProductSchema,
    queryProductSchema
} from '@/schemas/product.schema';

export type CreateProductDto = z.infer<typeof createProductSchema>['body'];
export type UpdateProductDto = z.infer<typeof updateProductSchema>['body'];
export type ProductIdDto = z.infer<typeof getProductSchema>['params'];
export type ProductQueryDto = z.infer<typeof queryProductSchema>['query'];
