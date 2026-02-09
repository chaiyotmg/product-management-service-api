import { Category, ICategory } from '@/models';
import { FilterQuery } from 'mongoose';

export const findAllCategories = async (page: number, limit: number, search?: string) => {
  const query: FilterQuery<ICategory> = { deletedAt: null };
  if (search) {
    query.name = { $regex: search, $options: 'i' };
  }
  const skip: number = (page - 1) * limit;
  const items: ICategory[] = await Category.find(query).skip(skip).limit(limit).sort({ name: 1 });
  const total: number = await Category.countDocuments(query);
  return { items, total };
};

export const findById = async (id: string) => {
  return Category.findOne({ _id: id, deletedAt: null });
};

export const findCategoryByName = async (name: string) => {
  return Category.findOne({
    name: { $regex: new RegExp(`^${name}$`, 'i') },
    deletedAt: null
  });
};

export const findCategoryByNormalizedName = async (normalizedName: string) => {
  return Category.findOne({ normalizedName, deletedAt: null });
};

export const findCategoryBySlug = async (slug: string) => {
  return Category.findOne({ slug, deletedAt: null });
};

export const createCategory = async (data: Partial<ICategory>) => {
  return new Category(data).save();
};

export const updateCategory = async (id: string, data: Partial<ICategory>) => {
  return Category.findOneAndUpdate({ _id: id, deletedAt: null }, data, { new: true });
};

export const softDeleteCategory = async (id: string) => {
  return Category.findOneAndUpdate({ _id: id, deletedAt: null }, { deletedAt: new Date() }, { new: true });
};
