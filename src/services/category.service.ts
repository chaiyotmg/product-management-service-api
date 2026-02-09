import { categoryRepo, productRepo } from '@/repositories';
import { ICategory } from '@/models';
import { slugify, normalizeName } from '@/utils/string.utils';
import { CreateCategoryDto, UpdateCategoryDto } from '@/dtos';
import { IPagination } from '@/types';


export const getAllCategories = async (page: number, limit: number, search?: string) => {
  const { items, total }: { items: ICategory[], total: number } = await categoryRepo.findAllCategories(page, limit, search);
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

export const getCategoryById = async (id: string) => {
  const category: ICategory | null = await categoryRepo.findById(id);
  if (!category) {
    throw { statusCode: 404, message: 'Category not found' };
  }
  return category;
};

export const createCategory = async (data: CreateCategoryDto) => {
  const categoryData: Partial<ICategory> = { ...data };
  categoryData.name = data.name.trim();
  categoryData.normalizedName = normalizeName(categoryData.name);
  categoryData.slug = slugify(categoryData.name);
  const existing: ICategory | null = await categoryRepo.findCategoryByNormalizedName(categoryData.normalizedName);
  if (existing) throw { statusCode: 400, message: 'Category name already exists' };

  return categoryRepo.createCategory(categoryData);
};


export const updateCategory = async (id: string, data: UpdateCategoryDto) => {
  const categoryData: Partial<ICategory> = { ...data };
  if (categoryData.name) {
    categoryData.name = categoryData.name.trim();
    categoryData.normalizedName = normalizeName(categoryData.name);
    categoryData.slug = slugify(categoryData.name);
    const existing: ICategory | null = await categoryRepo.findCategoryByNormalizedName(categoryData.normalizedName);
    if (existing && existing._id.toString() !== id) {
      throw { statusCode: 400, message: 'Category name already exists' };
    }
  }

  const category: ICategory | null = await categoryRepo.updateCategory(id, categoryData);
  if (!category) throw { statusCode: 400, message: 'Category not found' };
  return category;
};


export const deleteCategory = async (id: string) => {
  const productCount: number = await productRepo.countActiveProductsByCategoryId(id);
  if (productCount > 0) throw { statusCode: 400, message: 'Cannot delete category with active products' };
  const category: ICategory | null = await categoryRepo.softDeleteCategory(id);
  if (!category) throw { statusCode: 400, message: 'Category not found' };
  return category;
};
