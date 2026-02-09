import { Response } from 'express';
import { categoryService } from '@/services';
import { successResponse } from '@/utils';
import { Request, IPagination } from '@/types';
import {
  CreateCategoryDto,
  UpdateCategoryDto,
  CategoryIdDto,
  CategoryQueryDto
} from '@/dtos';
import { ICategory} from '@/models';

export const getAllCategories = async (req: Request<{ query: CategoryQueryDto }>, res: Response) => {
  const { query }: { query: CategoryQueryDto } = req.dto!;
  const result: { items: ICategory[], pagination: IPagination } = await categoryService.getAllCategories(query.page, query.limit, query.search);
  return res.json(successResponse(result.items, 'Categories retrieved successfully', result.pagination));
};

export const getCategoryById = async (req: Request<{ params: CategoryIdDto }>, res: Response) => {
  const { params }: { params: CategoryIdDto } = req.dto!;
  const result: ICategory = await categoryService.getCategoryById(params.id);
  return res.json(successResponse(result, 'Category retrieved successfully'));
};

export const createCategory = async (req: Request<{ body: CreateCategoryDto }>, res: Response) => {
  const { body }: { body: CreateCategoryDto } = req.dto!;
  const result: ICategory = await categoryService.createCategory(body);
  return res.status(201).json(successResponse(result, 'Category created successfully'));
};

export const updateCategory = async (req: Request<{ params: CategoryIdDto, body: UpdateCategoryDto }>, res: Response) => {
  const { params, body }: { params: CategoryIdDto, body: UpdateCategoryDto } = req.dto!;
  const result: ICategory = await categoryService.updateCategory(params.id, body);
  return res.json(successResponse(result, 'Category updated successfully'));
};

export const deleteCategory = async (req: Request<{ params: CategoryIdDto }>, res: Response) => {
  const { params }: { params: CategoryIdDto } = req.dto!;
  const result: ICategory = await categoryService.deleteCategory(params.id);
  return res.json(successResponse(result, 'Category deleted successfully'));
};
