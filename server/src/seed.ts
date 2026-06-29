import { connectDatabase } from './config/database';
import { Product } from './models/product.model';

const products = [
  {
    name: 'Canvas Weekender',
    slug: 'canvas-weekender',
    description:
      'A durable canvas travel bag with reinforced handles, organized interior pockets, and a structured base for short business trips or weekend travel.',
    price: 129,
    images: [
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=80'
    ],
    stock: 8,
    category: 'Bags',
    isActive: true
  },
  {
    name: 'Leather Pouch',
    slug: 'leather-pouch',
    description:
      'A compact leather pouch for everyday carry essentials, finished with a soft lining and a low-profile zipper.',
    price: 45,
    images: [
      'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=1000&q=80'
    ],
    stock: 14,
    category: 'Accessories',
    isActive: true
  },
  {
    name: 'Everyday Backpack',
    slug: 'everyday-backpack',
    description:
      'A water-resistant backpack with a padded laptop sleeve, breathable back panel, and quick-access front compartment.',
    price: 89,
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=80'
    ],
    stock: 10,
    category: 'Bags',
    isActive: true
  }
];

async function seed() {
  await connectDatabase();
  await Product.deleteMany({});
  await Product.insertMany(products);
  console.log(`Seeded ${products.length} products`);
  process.exit(0);
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
