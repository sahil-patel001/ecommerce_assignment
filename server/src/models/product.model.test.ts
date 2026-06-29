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
});
