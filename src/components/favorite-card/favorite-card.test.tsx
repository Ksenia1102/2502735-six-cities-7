import { render, screen } from '@testing-library/react';
import { wrapWithProviders } from '../../utils/mock-component';
import { makeOffer, makeState } from '../../utils/mocks';
import FavoriteCard from './favorite-card';

describe('Component: FavoriteCard', () => {
  it('should render the offer', () => {
    const { wrappedComponent } = wrapWithProviders(<FavoriteCard offer={makeOffer('1', true)} />, makeState());

    render(wrappedComponent);

    expect(screen.getByText('Offer 1')).toBeInTheDocument();
    expect(screen.getByText('Premium')).toBeInTheDocument();
  });
});
