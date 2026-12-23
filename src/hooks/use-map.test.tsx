import { renderHook } from '@testing-library/react';
import { Map } from 'leaflet';
import useMap from './use-map';

describe('Hook: useMap', () => {
  const city = { latitude: 48.85, longitude: 2.35, zoom: 12 };

  it('should create a map and move it to the new city', () => {
    const mapRef = { current: document.createElement('div') };
    const { result, rerender } = renderHook(
      (location) => useMap(mapRef, location),
      { initialProps: city }
    );

    expect(result.current).toBeInstanceOf(Map);

    rerender({ latitude: 50.93, longitude: 6.96, zoom: 12 });

    expect(result.current?.getCenter().lat).toBeCloseTo(50.93);
  });
});
