import { render, screen } from '@testing-library/react';
import { makeReview } from '../../utils/mocks';
import ReviewItem from './review';

describe('Component: ReviewItem', () => {
  it('should render the author, text and date', () => {
    render(<ReviewItem review={makeReview()} />);

    expect(screen.getByText('Author')).toBeInTheDocument();
    expect(screen.getByText('Comment 1')).toBeInTheDocument();
    expect(screen.getByText('May 2020')).toBeInTheDocument();
  });
});
