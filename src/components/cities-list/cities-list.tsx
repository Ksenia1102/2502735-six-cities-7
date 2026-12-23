import { memo } from 'react';
import { AppRoute } from '../../const';
import { Link } from 'react-router-dom';

type CitiesListProps = {
  cities: readonly string[];
  activeCity: string;
  onCityChange: (city: string) => void;
};

function CitiesList({ cities, activeCity, onCityChange }: CitiesListProps): JSX.Element {
  return (
    <div className="tabs">
      <section className="locations container">
        <ul className="locations__list tabs__list">
          {cities.map((city) => {
            const isActive = city === activeCity;

            return (
              <li key={city} className="locations__item">
                <Link
                  className={`locations__item-link tabs__item ${isActive ? 'tabs__item--active' : ''}`}
                  to={AppRoute.Home}
                  onClick={() => onCityChange(city)}
                >
                  <span>{city}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}

const MemoizedCitiesList = memo(CitiesList);

export default MemoizedCitiesList;
