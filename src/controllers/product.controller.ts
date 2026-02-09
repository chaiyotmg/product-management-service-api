import { Response } from 'express';
import { productService } from '@/services';
import { successResponse } from '@/utils';
import { Request, IPagination } from '@/types';
import {
  CreateProductDto,
  UpdateProductDto,
  ProductIdDto,
  ProductQueryDto
} from '@/dtos';
import { IProduct } from '@/models';

export const getAllProducts = async (req: Request<{ query: ProductQueryDto }>, res: Response) => {
  const { query }: { query: ProductQueryDto } = req.dto!;
  const result: { items: IProduct[], pagination: IPagination } = await productService.getAllProducts(query.page, query.limit, query.search);
  return res.json(successResponse(result.items, 'Products retrieved successfully', result.pagination));
};

export const getProductById = async (req: Request<{ params: ProductIdDto }>, res: Response) => {
  const { params }: { params: ProductIdDto } = req.dto!;
  const result: IProduct = await productService.getProductById(params.id);
  return res.json(successResponse(result, 'Product retrieved successfully'));
};

export const createProduct = async (req: Request<{ body: CreateProductDto }>, res: Response) => {
  const { body }: { body: CreateProductDto } = req.dto!;
  const result: IProduct = await productService.createProduct(body);
  return res.status(201).json(successResponse(result, 'Product created successfully'));
};

export const updateProduct = async (req: Request<{ params: ProductIdDto, body: UpdateProductDto }>, res: Response) => {
  const { params, body }: { params: ProductIdDto, body: UpdateProductDto } = req.dto!;
  const result: IProduct = await productService.updateProduct(params.id, body);
  return res.json(successResponse(result, 'Product updated successfully'));
};

export const deleteProduct = async (req: Request<{ params: ProductIdDto }>, res: Response) => {
  const { params }: { params: ProductIdDto } = req.dto!;
  const result: IProduct = await productService.deleteProduct(params.id);
  return res.json(successResponse(result, 'Product deleted successfully'));
};


