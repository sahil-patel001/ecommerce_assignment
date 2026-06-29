export function formatCurrency(value: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(value);
}

export function getPrimaryImage(images: string[]) {
  return images[0] ?? '/placeholder-product.svg';
}
