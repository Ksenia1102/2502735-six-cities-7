import { render, screen } from '@testing-library/react';
import { wrapWithProviders } from '../../utils/mock-component';
import { makeOffer, makeState } from '../../utils/mocks';
import OfferList from './offer-list';

describe('Component: OfferList', () => {
  it.each([false, true])('should render all cards (isNear: %s)', (isNear) => {
    const { wrappedComponent } = wrapWithProviders(
      <OfferList offers={[makeOffer('1'), makeOffer('2')]} isNear={isNear} />,
      makeState()
    );

    render(wrappedComponent);

    expect(screen.getAllByRole('article')).toHaveLength(2);
  });
});
