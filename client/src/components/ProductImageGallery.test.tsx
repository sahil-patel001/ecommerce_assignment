import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ProductImageGallery } from './ProductImageGallery';

const images = [
  'https://example.com/bag-front.jpg',
  'https://example.com/bag-side.jpg',
  'https://example.com/bag-inside.jpg'
];

describe('ProductImageGallery', () => {
  it('shows the first image by default and switches when a thumbnail is selected', async () => {
    render(<ProductImageGallery images={images} productName="Canvas Weekender" />);

    expect(screen.getByRole('img', { name: 'Canvas Weekender image 1' })).toHaveAttribute(
      'src',
      images[0]
    );

    await userEvent.click(screen.getByRole('button', { name: 'Show Canvas Weekender image 2' }));

    expect(screen.getByRole('img', { name: 'Canvas Weekender image 2' })).toHaveAttribute(
      'src',
      images[1]
    );
  });
});
