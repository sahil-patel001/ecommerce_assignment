import { Router } from 'express';
import { AppError } from '../errors/AppError';
import { asyncHandler } from '../middleware/asyncHandler';
import { Product } from '../models/product.model';
import { productSlugParamSchema } from '../validators/productSchemas';

export const productsRouter = Router();

productsRouter.get(
  '/',
  asyncHandler(async (_req, res) => {
    const products = await Product.find({ isActive: true }).sort({ createdAt: -1 });
    res.json({ products: products.map((product) => product.toJSON()) });
  })
);

productsRouter.get(
  '/:slug',
  asyncHandler(async (req, res) => {
    const { slug } = productSlugParamSchema.parse(req.params);
    const product = await Product.findOne({ slug, isActive: true });

    if (!product) {
      throw new AppError('Product not found', 404);
    }

    res.json({ product: product.toJSON() });
  })
);
