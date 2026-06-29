import { memo, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Button } from '../../components/Button';
import { Price } from '../../components/Price';
import type { Product } from '../../types';
import { getPrimaryImage } from '../../utils/formatters';

type ProductCardProps = {
  product: Product;
  isAdding?: boolean;
  onAddToCart: (productId: string) => void;
};

export const ProductCard = memo(function ProductCard({
  product,
  isAdding = false,
  onAddToCart
}: ProductCardProps) {
  const handleAdd = useCallback(() => {
    onAddToCart(product.id);
  }, [onAddToCart, product.id]);

  return (
    <article className="product-card">
      <Link to={`/products/${product.slug}`} className="product-card__image-link">
        <img src={getPrimaryImage(product.images)} alt={product.name} onError={handleImageError} />
        <span className="product-card__view">
          View details
          <ArrowUpRight size={16} aria-hidden="true" />
        </span>
      </Link>
      <div className="product-card__body">
        <div>
          <div className="product-card__meta">
            <p className="product-card__category">{product.category ?? 'Featured'}</p>
            <span>{product.stock} left</span>
          </div>
          <h2>
            <Link to={`/products/${product.slug}`}>{product.name}</Link>
          </h2>
          <p>{product.description}</p>
        </div>
        <div className="product-card__footer">
          <Price value={product.price} />
          <Button type="button" disabled={isAdding || product.stock === 0} onClick={handleAdd}>
            {product.stock === 0 ? 'Out of stock' : 'Add to Cart'}
          </Button>
        </div>
      </div>
    </article>
  );
});

function handleImageError(event: React.SyntheticEvent<HTMLImageElement>) {
  event.currentTarget.src = '/placeholder-product.svg';
}
