import { useCallback, useEffect, useState } from 'react';
import { ArrowLeft, ShieldCheck, Truck } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { Button } from '../components/Button';
import { ErrorState } from '../components/ErrorState';
import { LoadingState } from '../components/LoadingState';
import { Price } from '../components/Price';
import { ProductImageGallery } from '../components/ProductImageGallery';
import { QuantityControl } from '../components/QuantityControl';
import { addCartItem, openCart } from '../features/cart/cartSlice';
import { clearProductDetails, fetchProductDetails } from '../features/products/productDetailsSlice';
import { useAppDispatch, useAppSelector } from '../hooks';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const dispatch = useAppDispatch();
  const { item: product, isLoading, error } = useAppSelector((state) => state.productDetails);
  const isUpdatingCart = useAppSelector((state) => state.cart.isUpdating);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (slug) {
      dispatch(fetchProductDetails(slug));
    }

    return () => {
      dispatch(clearProductDetails());
    };
  }, [dispatch, slug]);

  useEffect(() => {
    setQuantity(1);
  }, [product?.id]);

  const handleIncrease = useCallback(() => {
    setQuantity((current) => Math.min(current + 1, product?.stock ?? current + 1));
  }, [product?.stock]);

  const handleDecrease = useCallback(() => {
    setQuantity((current) => Math.max(1, current - 1));
  }, []);

  const handleAddToCart = useCallback(() => {
    if (!product) {
      return;
    }

    dispatch(addCartItem({ productId: product.id, quantity }))
      .unwrap()
      .then(() => dispatch(openCart()))
      .catch(() => dispatch(openCart()));
  }, [dispatch, product, quantity]);

  if (isLoading) {
    return <LoadingState label="Loading product details" variant="product-detail" />;
  }

  if (error) {
    return <ErrorState message={error} />;
  }

  if (!product) {
    return <ErrorState message="Product not found" />;
  }

  return (
    <main className="page-shell product-detail">
      <Link to="/" className="back-link">
        <ArrowLeft size={18} aria-hidden="true" />
        Back to products
      </Link>
      <ProductImageGallery images={product.images} productName={product.name} />
      <section className="product-detail__content">
        <p className="product-card__category">{product.category ?? 'Featured'}</p>
        <h1>{product.name}</h1>
        <Price value={product.price} className="product-detail__price" />
        <p>{product.description}</p>
        <div className="detail-promises" aria-label="Purchase highlights">
          <span>
            <Truck size={18} aria-hidden="true" />
            Fast dispatch
          </span>
          <span>
            <ShieldCheck size={18} aria-hidden="true" />
            Quality checked
          </span>
        </div>
        <div className="stock-row">
          <span className={product.stock > 0 ? 'stock-row__available' : 'stock-row__empty'}>
            {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
          </span>
        </div>
        <div className="product-detail__actions">
          <QuantityControl
            productName={product.name}
            quantity={quantity}
            max={product.stock}
            disabled={isUpdatingCart || product.stock === 0}
            onIncrease={handleIncrease}
            onDecrease={handleDecrease}
          />
          <Button
            type="button"
            disabled={isUpdatingCart || product.stock === 0}
            onClick={handleAddToCart}
          >
            Add to Cart
          </Button>
        </div>
      </section>
    </main>
  );
}
