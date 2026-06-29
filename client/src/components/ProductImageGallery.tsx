import { memo, useCallback, useEffect, useMemo, useState } from 'react';
import { getPrimaryImage } from '../utils/formatters';

type ProductImageGalleryProps = {
  images: string[];
  productName: string;
};

type ThumbnailButtonProps = {
  image: string;
  index: number;
  productName: string;
  isSelected: boolean;
  onSelect: (index: number) => void;
};

const ThumbnailButton = memo(function ThumbnailButton({
  image,
  index,
  productName,
  isSelected,
  onSelect
}: ThumbnailButtonProps) {
  const handleSelect = useCallback(() => onSelect(index), [index, onSelect]);

  return (
    <button
      type="button"
      className={`gallery__thumb ${isSelected ? 'gallery__thumb--active' : ''}`}
      aria-label={`Show ${productName} image ${index + 1}`}
      aria-pressed={isSelected}
      onClick={handleSelect}
    >
      <img src={image} alt="" onError={handleImageError} />
    </button>
  );
});

export function ProductImageGallery({ images, productName }: ProductImageGalleryProps) {
  const safeImages = useMemo(() => (images.length > 0 ? images : ['/placeholder-product.svg']), [images]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedImage = safeImages[selectedIndex] ?? getPrimaryImage(safeImages);

  useEffect(() => {
    setSelectedIndex(0);
  }, [safeImages, productName]);

  const handleSelect = useCallback((index: number) => {
    setSelectedIndex(index);
  }, []);

  return (
    <div className="gallery">
      <div className="gallery__main">
        <img
          src={selectedImage}
          alt={`${productName} image ${selectedIndex + 1}`}
          onError={handleImageError}
        />
      </div>
      <div className="gallery__thumbs" aria-label={`${productName} image gallery`}>
        {safeImages.map((image, index) => (
          <ThumbnailButton
            key={`${image}-${index}`}
            image={image}
            index={index}
            productName={productName}
            isSelected={index === selectedIndex}
            onSelect={handleSelect}
          />
        ))}
      </div>
    </div>
  );
}

function handleImageError(event: React.SyntheticEvent<HTMLImageElement>) {
  event.currentTarget.src = '/placeholder-product.svg';
}
