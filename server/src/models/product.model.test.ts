import { Product } from './product.model';

describe('Product model', () => {
  it('requires at least one image for PDP gallery support', () => {
    const product = new Product({
      name: 'Canvas Weekender',
      slug: 'canvas-weekender',
      description: 'Durable weekender bag with multiple compartments.',
      price: 129,
      images: [],
      stock: 8,
      isActive: true
    });

    const error = product.validateSync();

    expect(error?.errors.images?.message).toContain('at least one image');
  });

  it('requires stock to be an integer', () => {
    const product = new Product({
      name: 'Canvas Weekender',
      slug: 'canvas-weekender',
      description: 'Durable weekender bag with multiple compartments.',
      price: 129,
      images: ['https://example.com/bag.jpg'],
      stock: 2.5,
      isActive: true
    });

    const error = product.validateSync();

    expect(error?.errors.stock?.message).toContain('Stock must be an integer');
  });
});
