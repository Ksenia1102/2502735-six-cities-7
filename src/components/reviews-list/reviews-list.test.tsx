import { render, screen } from '@testing-library/react';
import { makeReview } from '../../utils/mocks';
import ReviewsList from './reviews-list';

describe('Component: ReviewsList', () => {
  it('should render all reviews', () => {
    render(<ReviewsList reviews={[makeReview('1'), makeReview('2')]} />);

    expect(screen.getAllByRole('listitem')).toHaveLength(2);
  });
});
