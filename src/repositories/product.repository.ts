import { Product, IProduct, Category } from '@/models';
import { FilterQuery } from 'mongoose';

export const findAllProducts = async (page: number, limit: number, search?: string) => {
  const query: FilterQuery<IProduct> = { deletedAt: null };
  if (search) {
    const matchedCategories = await Category.find({
      name: { $regex: search, $options: 'i' },
      deletedAt: null
    }).select('_id');

    const categoryIds = matchedCategories.map(c => c._id);

    query.$or = [
      { name: { $regex: search, $options: 'i' } },
      { categoryId: { $in: categoryIds } }
    ];
  }

  const skip: number = (page - 1) * limit;
  const items: IProduct[] = await Product.find(query).skip(skip).limit(limit).sort({ name: 1 }).populate('categoryId', 'name');
  const total: number = await Product.countDocuments(query);
  return { items, total };
};

export const findById = async (id: string) => {
  return Product.findOne({ _id: id, deletedAt: null }).populate('categoryId', 'name');
};

export const findProductByName = async (name: string) => {
  return Product.findOne({
    name: { $regex: new RegExp(`^${name}$`, 'i') },
    deletedAt: null
  });
};

export const findProductBySku = async (sku: string) => {
  return Product.findOne({ sku, deletedAt: null });
};

export const findProductByNormalizedName = async (normalizedName: string) => {
  return Product.findOne({ normalizedName, deletedAt: null });
};

export const createProduct = async (data: Partial<IProduct>) => {
  return new Product(data).save();
};

export const updateProduct = async (id: string, data: Partial<IProduct>) => {
  return Product.findOneAndUpdate({ _id: id, deletedAt: null }, data, { new: true });
};

export const softDeleteProduct = async (id: string) => {
  return Product.findOneAndUpdate({ _id: id, deletedAt: null }, { deletedAt: new Date() }, { new: true });
};

export const countActiveProductsByCategoryId = async (categoryId: string) => {
  return Product.countDocuments({ categoryId, deletedAt: null });
};
