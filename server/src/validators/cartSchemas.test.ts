import { addCartItemSchema, updateCartItemSchema } from './cartSchemas';

describe('cart request validation', () => {
  it('rejects quantities below one', () => {
    const result = addCartItemSchema.safeParse({
      productId: '672f2d6f20476206b59194b3',
      quantity: 0
    });

    expect(result.success).toBe(false);
  });

  it('accepts a positive integer update quantity', () => {
    const result = updateCartItemSchema.safeParse({ quantity: 3 });

    expect(result.success).toBe(true);
  });
});
