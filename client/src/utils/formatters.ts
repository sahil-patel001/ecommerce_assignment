export function formatCurrency(value: number) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR'
  }).format(value);
}

export function getPrimaryImage(images: string[]) {
  return images[0] ?? '/placeholder-product.svg';
}
