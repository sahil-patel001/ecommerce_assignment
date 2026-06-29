type LoadingStateProps = {
  label?: string;
  variant?: 'page' | 'products' | 'product-detail';
};

export function LoadingState({ label = 'Loading', variant = 'page' }: LoadingStateProps) {
  if (variant === 'products') {
    return <ProductListSkeleton label={label} />;
  }

  if (variant === 'product-detail') {
    return <ProductDetailSkeleton label={label} />;
  }

  return (
    <div className="state state--loading" role="status" aria-label={label}>
      <span className="skeleton skeleton--line skeleton--line-short" />
      <span className="skeleton skeleton--line" />
    </div>
  );
}

export function CartSkeleton() {
  return (
    <div className="cart-skeleton" role="status" aria-label="Loading cart">
      {Array.from({ length: 3 }).map((_, index) => (
        <div className="cart-item cart-item--skeleton" key={index}>
          <span className="cart-item__media skeleton" />
          <div className="cart-item__content">
            <div className="cart-item__details">
              <span className="skeleton skeleton--line" />
              <span className="skeleton skeleton--line skeleton--line-short" />
            </div>
            <div className="cart-item__controls">
              <span className="skeleton skeleton--pill" />
              <span className="skeleton skeleton--icon" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function ProductListSkeleton({ label }: { label: string }) {
  return (
    <main className="page-shell" role="status" aria-label={label}>
      <section className="hero hero--skeleton">
        <div className="hero__content">
          <span className="skeleton skeleton--line skeleton--eyebrow" />
          <span className="skeleton skeleton--heading" />
          <div className="hero__meta">
            <span className="skeleton skeleton--chip" />
            <span className="skeleton skeleton--chip" />
            <span className="skeleton skeleton--chip" />
          </div>
        </div>
        <div className="hero__copy hero__copy--skeleton">
          <span className="skeleton skeleton--line" />
          <span className="skeleton skeleton--line" />
          <span className="skeleton skeleton--line skeleton--line-short" />
        </div>
      </section>

      <section className="product-grid" aria-hidden="true">
        {Array.from({ length: 6 }).map((_, index) => (
          <article className="product-card product-card--skeleton" key={index}>
            <span className="product-card__image-link skeleton" />
            <div className="product-card__body">
              <div>
                <div className="product-card__meta">
                  <span className="skeleton skeleton--line skeleton--eyebrow" />
                  <span className="skeleton skeleton--line skeleton--stock" />
                </div>
                <span className="skeleton skeleton--line skeleton--title" />
                <span className="skeleton skeleton--line" />
                <span className="skeleton skeleton--line skeleton--line-short" />
              </div>
              <div className="product-card__footer">
                <span className="skeleton skeleton--price" />
                <span className="skeleton skeleton--button" />
              </div>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}

function ProductDetailSkeleton({ label }: { label: string }) {
  return (
    <main className="page-shell product-detail" role="status" aria-label={label}>
      <span className="back-link back-link--skeleton skeleton skeleton--line skeleton--line-short" />
      <section className="gallery gallery--skeleton" aria-hidden="true">
        <span className="gallery__main skeleton" />
        <div className="gallery__thumbs">
          {Array.from({ length: 3 }).map((_, index) => (
            <span className="gallery__thumb skeleton" key={index} />
          ))}
        </div>
      </section>
      <section className="product-detail__content product-detail__content--skeleton" aria-hidden="true">
        <span className="skeleton skeleton--line skeleton--eyebrow" />
        <span className="skeleton skeleton--detail-heading" />
        <span className="skeleton skeleton--price" />
        <span className="skeleton skeleton--line" />
        <span className="skeleton skeleton--line" />
        <span className="skeleton skeleton--line skeleton--line-short" />
        <div className="detail-promises">
          <span className="skeleton skeleton--chip" />
          <span className="skeleton skeleton--chip" />
        </div>
        <span className="skeleton skeleton--line skeleton--line-short" />
        <div className="product-detail__actions">
          <span className="skeleton skeleton--pill" />
          <span className="skeleton skeleton--button" />
        </div>
      </section>
    </main>
  );
}
