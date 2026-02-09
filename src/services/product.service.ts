import { Types } from 'mongoose';
import { productRepo, categoryRepo } from '@/repositories';
import { ICategory, IProduct } from '@/models';
import { normalizeName } from '@/utils/string.utils';
import { generateProductSku } from '@/utils/sku.utils';
import { CreateProductDto, UpdateProductDto } from '@/dtos';
import { IPagination } from '@/types';


export const getAllProducts = async (page: number, limit: number, search?: string) => {
  const { items, total }: { items: IProduct[], total: number } = await productRepo.findAllProducts(page, limit, search);
  const pagination: IPagination = {
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  };
  return {
    items,
    pagination,
  };
};

export const getProductById = async (id: string) => {
  const product: IProduct | null = await productRepo.findById(id);
  if (!product) {
    throw { statusCode: 404, message: 'Product not found' };
  }
  return product;
};

export const createProduct = async (data: CreateProductDto) => {
  const productData: Partial<IProduct> = {
    name: data.name.trim(),
    description: data.description,
    price: data.price,
    stock: data.stock,
    categoryId: new Types.ObjectId(data.categoryId),
    normalizedName: normalizeName(data.name.trim()),
    sku: generateProductSku()
  };
  const existingName: IProduct | null = await productRepo.findProductByNormalizedName(productData.normalizedName!);
  if (existingName) throw { statusCode: 400, message: 'Product name already exists' };
  let existingSku: IProduct | null = await productRepo.findProductBySku(productData.sku!);
  let count = 0;
  while (existingSku != null) {
    productData.sku = generateProductSku();
    existingSku = await productRepo.findProductBySku(productData.sku!);
    count++;
    if (count > 3) {
      console.error('Product SKU generation failed');
      throw { statusCode: 500, message: 'Create product failed' };
    }
  }

  const category: ICategory | null = await categoryRepo.findById(data.categoryId);
  if (!category) throw { statusCode: 400, message: 'Category not found' };
  return productRepo.createProduct(productData);
};



export const updateProduct = async (id: string, data: UpdateProductDto) => {
  const productData: Partial<IProduct> = {};

  if (data.name) {
    productData.name = data.name.trim();
    productData.normalizedName = normalizeName(data.name);

    const existingName = await productRepo.findProductByNormalizedName(productData.normalizedName);
    if (existingName && existingName._id.toString() !== id) {
      throw { statusCode: 400, message: 'Product name already exists' };
    }
  }

  if (data.description !== undefined) productData.description = data.description;
  if (data.price !== undefined) productData.price = data.price;
  if (data.stock !== undefined) productData.stock = data.stock;
  if (data.categoryId) {
    productData.categoryId = new Types.ObjectId(data.categoryId);
    const category: ICategory | null = await categoryRepo.findById(data.categoryId);
    if (!category) throw { statusCode: 400, message: 'Category not found' };
  }

  const product: IProduct | null = await productRepo.updateProduct(id, productData);
  if (!product) throw { statusCode: 400, message: 'Product not found' };
  return product;
};

export const deleteProduct = async (id: string) => {
  const product: IProduct | null = await productRepo.softDeleteProduct(id);
  if (!product) throw { statusCode: 400, message: 'Product not found' };
  return product;
};
