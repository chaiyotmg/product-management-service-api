import { Schema, model, Document, Types } from 'mongoose';

export interface IProduct extends Document {
  sku: string;
  name: string;
  normalizedName: string;
  description?: string;
  price: number;
  stock: number;
  categoryId: Types.ObjectId;
  deletedAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

const productSchema = new Schema<IProduct>(
  {
    sku: { type: String, required: true },
    name: { type: String, required: true },
    normalizedName: { type: String, required: true },
    description: { type: String },
    price: { type: Number, required: true, min: 0 },
    stock: { type: Number, required: true, min: 0 },
    categoryId: { type: Schema.Types.ObjectId, ref: 'Category', required: true, index: true },
    deletedAt: { type: Date, default: null },
  },
  {
    timestamps: true,
    versionKey: false
  }
);

productSchema.index(
  { sku: 1 },
  { unique: true, partialFilterExpression: { deletedAt: null } }
);

productSchema.index(
  { normalizedName: 1 },
  { unique: true, partialFilterExpression: { deletedAt: null } }
);

productSchema.index(
  { name: 1 },
  { partialFilterExpression: { deletedAt: null } }
);


productSchema.pre('find', function (this: any) {
  if (!this.getOptions().ignoreDeleted) {
    this.where({ deletedAt: null });
  }
});

productSchema.pre('findOne', function (this: any) {
  if (!this.getOptions().ignoreDeleted) {
    this.where({ deletedAt: null });
  }
});

export const Product = model<IProduct>('Product', productSchema);
