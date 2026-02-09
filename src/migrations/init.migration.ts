
import { Category, Product } from '@/models';
import { connectDatabase } from '@/config';
import { normalizeName, slugify } from '@/utils/string.utils';
import { generateProductSku } from '@/utils/sku.utils';

const seedData = async () => {
  try {
    await connectDatabase();
    await Category.deleteMany({});
    await Product.deleteMany({});

    const categoryData = [
      { name: 'Electronics', product: 'Smartphone', desc: 'Latest flagship model' },
      { name: 'Furniture', product: 'Modern Sofa', desc: 'Comfortable 3-seater' },
      { name: 'Clothing', product: 'Cotton T-Shirt', desc: '100% organic cotton' },
      { name: 'Books', product: 'Fantasy Novel', desc: 'Bestselling epic adventure' },
      { name: 'Home & Kitchen', product: 'Coffee Maker', desc: 'Programmable drip coffee' },
      { name: 'Sports & Outdoors', product: 'Yoga Mat', desc: 'Non-slip eco-friendly' },
      { name: 'Toys & Games', product: 'Board Game', desc: 'Strategy game for family' },
      { name: 'Health & Personal Care', product: 'Electric Toothbrush', desc: 'Sonic cleaning technology' },
      { name: 'Automotive', product: 'Engine Oil', desc: 'Full synthetic 5W-30' },
      { name: 'Beauty', product: 'Facial Cleanser', desc: 'Gentle for all skin types' },
      { name: 'Grocery', product: 'Organic Milk', desc: 'Fresh from local farm' },
      { name: 'Pet Supplies', product: 'Dog Food', desc: 'Premium grain-free kibble' },
      { name: 'Office Products', product: 'Notebook', desc: 'Leather-bound journal' },
      { name: 'Tools & Home Improvement', product: 'Drill Set', desc: 'Cordless with 2 batteries' },
      { name: 'Baby', product: 'Diapers', desc: 'Soft and absorbent' },
      { name: 'Garden & Outdoor', product: 'Lawn Mower', desc: 'Electric self-propelled' },
      { name: 'Musical Instruments', product: 'Acoustic Guitar', desc: 'Solid spruce top' },
      { name: 'Arts, Crafts & Sewing', product: 'Watercolor Set', desc: '24 professional colors' },
      { name: 'Jewelry', product: 'Silver Necklace', desc: 'Sterling silver chain' },
      { name: 'Watches', product: 'Smart Watch', desc: 'Fitness and heart rate tracker' }
    ];

    const categories = [];
    const products: any[] = [];

    for (const item of categoryData) {
      const cat = await Category.create({
        name: item.name,
        normalizedName: normalizeName(item.name),
        slug: slugify(item.name),
        description: `High quality products in ${item.name} category`,
      });
      categories.push(cat);

      products.push({
        sku: generateProductSku(),
        name: item.product,
        normalizedName: normalizeName(item.product),
        description: item.desc,
        price: Math.floor(Math.random() * 5000) + 100,
        stock: Math.floor(Math.random() * 50) + 10,
        categoryId: cat._id,
      });
    }

    await Product.insertMany(products);
    console.log(`${categories.length} Categories seeded.`);
    console.log(`${products.length} Products seeded.`);
    process.exit(0);
  } catch (error) {
    console.error('Migration failed:', error);
    process.exit(1);
  }
};

seedData();
