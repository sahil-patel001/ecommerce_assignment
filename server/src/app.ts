import cors from 'cors';
import express from 'express';
import { AppError } from './errors/AppError';
import { errorHandler } from './middleware/errorHandler';
import { cartRouter } from './routes/cart.routes';
import { productsRouter } from './routes/products.routes';

export function createApp(clientOrigin = 'http://localhost:5173') {
  const app = express();

  app.use(cors({ origin: clientOrigin }));
  app.use(express.json());

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.use('/api/products', productsRouter);
  app.use('/api/cart', cartRouter);

  app.use((_req, _res, next) => {
    next(new AppError('Route not found', 404));
  });

  app.use(errorHandler);

  return app;
}
