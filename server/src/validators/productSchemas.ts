import { z } from 'zod';

export const productSlugParamSchema = z.object({
  slug: z.string().min(1).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Invalid product slug')
});
