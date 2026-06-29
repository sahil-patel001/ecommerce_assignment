import { memo } from 'react';
import { Button } from './Button';

type QuantityControlProps = {
  productName: string;
  quantity: number;
  min?: number;
  max?: number;
  disabled?: boolean;
  onIncrease: () => void;
  onDecrease: () => void;
};

export const QuantityControl = memo(function QuantityControl({
  productName,
  quantity,
  min = 1,
  max,
  disabled = false,
  onIncrease,
  onDecrease
}: QuantityControlProps) {
  return (
    <div className="quantity-control">
      <Button
        type="button"
        variant="secondary"
        aria-label={`Decrease ${productName} quantity`}
        disabled={disabled || quantity <= min}
        onClick={onDecrease}
      >
        -
      </Button>
      <span aria-label={`${productName} quantity`}>{quantity}</span>
      <Button
        type="button"
        variant="secondary"
        aria-label={`Increase ${productName} quantity`}
        disabled={disabled || (max !== undefined && quantity >= max)}
        onClick={onIncrease}
      >
        +
      </Button>
    </div>
  );
});
