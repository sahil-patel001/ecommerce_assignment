import { formatCurrency } from '../utils/formatters';

type PriceProps = {
  value: number;
  className?: string;
};

export function Price({ value, className = '' }: PriceProps) {
  return <span className={`price ${className}`.trim()}>{formatCurrency(value)}</span>;
}
