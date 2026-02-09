import { Schema, model, Document } from 'mongoose';

export interface ICategory extends Document {
  name: string;
  normalizedName: string;
  slug: string;
  description?: string;
  deletedAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

const categorySchema = new Schema<ICategory>(
  {
    name: { type: String, required: true },
    normalizedName: { type: String, required: true },
    slug: { type: String, required: true },
    description: { type: String },
    deletedAt: { type: Date, default: null },
  },
  {
    timestamps: true,
    versionKey: false
  }
);

categorySchema.index(
  { normalizedName: 1 },
  { unique: true, partialFilterExpression: { deletedAt: null } }
);

categorySchema.index(
  { name: 1 },
  { partialFilterExpression: { deletedAt: null } }
);

categorySchema.index(
  { slug: 1 },
  { unique: true, partialFilterExpression: { deletedAt: null } }
);


categorySchema.pre('find', function (this: any) {
  this.where({ deletedAt: null });
});

categorySchema.pre('findOne', function (this: any) {
  this.where({ deletedAt: null });
});

export const Category = model<ICategory>('Category', categorySchema);
