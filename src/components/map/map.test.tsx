import { render } from '@testing-library/react';
import { Pin } from '../../const';
import { makeOffer } from '../../utils/mocks';
import Map from './map';

describe('Component: Map', () => {
  it('should render the markers and highlight the selected one', () => {
    const offers = [makeOffer('1'), makeOffer('2')];

    const { container } = render(
      <Map city={offers[0].city.location} points={offers} selectedPoint="2" />
    );

    const icons = container.querySelectorAll('.leaflet-marker-icon');
    expect(icons).toHaveLength(2);
    expect(icons[1]).toHaveAttribute('src', Pin.Active);
  });
});
