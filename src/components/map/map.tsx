import { useRef, useEffect, memo } from 'react';
import { Icon, Marker, layerGroup } from 'leaflet';
import useMap from '../../hooks/use-map';
import { Location, Point } from '../../types/offer';
import { Pin } from '../../const';
import 'leaflet/dist/leaflet.css';

type MapProps = {
  city: Location;
  points: Point[];
  selectedPoint: string | null;
};

const DEFAULT_ICON = new Icon({
  iconUrl: Pin.Default,
  iconSize: [27, 39],
  iconAnchor: [13, 39],
});

const ACTIVE_ICON = new Icon({
  iconUrl: Pin.Active,
  iconSize: [27, 39],
  iconAnchor: [13, 39],
});

function Map(props: MapProps): JSX.Element {
  const { city, points, selectedPoint } = props;

  const mapRef = useRef(null);
  const map = useMap(mapRef, city);

  useEffect(() => {
    if (map) {
      const markerLayer = layerGroup().addTo(map);

      points.forEach((point) => {
        const marker = new Marker({
          lat: point.location.latitude,
          lng: point.location.longitude,
        });

        marker
          .setIcon(
            selectedPoint !== null && point.id === selectedPoint
              ? ACTIVE_ICON
              : DEFAULT_ICON
          )
          .addTo(markerLayer);
      });

      return () => {
        map.removeLayer(markerLayer);
      };
    }
  }, [map, points, selectedPoint]);

  return <div style={{ height: '100%', width: '100%' }} ref={mapRef}></div>;
}

const MemoizedMap = memo(Map);

export default MemoizedMap;
