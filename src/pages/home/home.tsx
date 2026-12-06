import { Link } from 'react-router-dom';
import { useState } from 'react';
import CitiesList from '../../components/cities-list/cities-list';
import OfferList from '../../components/offer-list/offer-list';
import Spinner from '../../components/spinner/spinner';
import SortOptions, { SortType } from '../../components/sort-options/sort-options';
import Map from '../../components/map/map';
import { AppRoute, AuthorizationStatus, CITIES } from '../../const';
import { useAppDispatch, useAppSelector } from '../../hooks/use-store';
import { changeCity } from '../../store/action';
import sortOffers from '../../utils/sort-offers';

function Home(): JSX.Element {

  const dispatch = useAppDispatch();
  const isOffersLoading = useAppSelector((state) => state.isOffersLoading);
  const activeCity = useAppSelector((state) => state.city);
  const offers = useAppSelector((state) => state.offers);
  const hasError = useAppSelector((state) => state.hasError);
  const authorizationStatus = useAppSelector((state) => state.authorizationStatus);
  const userEmail = useAppSelector((state) => state.userEmail);

  const [activeSort, setActiveSort] = useState<SortType>('Popular');
  const [selectedPoint, setSelectedPoint] = useState<string | null>(null);

  const cityOffers = offers.filter((offer) => offer.city.name === activeCity);
  const sortedOffers = sortOffers(cityOffers, activeSort);
  const city = cityOffers[0]?.city.location ?? offers[0]?.city.location;
  const points = sortedOffers.map(({ id, location }) => ({ id, location }));

  const handleCityChange = (newCity: string) => {
    dispatch(changeCity(newCity));
  };

  return (
    <div className="page page--gray page--main">
      <header className="header">
        <div className="container">
          <div className="header__wrapper">
            <div className="header__left">
              <a className="header__logo-link header__logo-link--active">
                <img className="header__logo" src="img/logo.svg" alt="6 cities logo" width="81" height="41" />
              </a>
            </div>
            <nav className="header__nav">
              {authorizationStatus === AuthorizationStatus.Auth ? (
                <ul className="header__nav-list">
                  <li className="header__nav-item user">
                    <Link
                      className="header__nav-link header__nav-link--profile"
                      to={AppRoute.Favorites}
                    >
                      <div className="header__avatar-wrapper user__avatar-wrapper"></div>
                      <span className="header__user-name user__name">
                        {userEmail ?? 'User'}
                      </span>
                      <span className="header__favorite-count">3</span>
                    </Link>
                  </li>
                  <li className="header__nav-item">
                    <a className="header__nav-link" href="#">
                      <span className="header__signout">Sign out</span>
                    </a>
                  </li>
                </ul>
              ) : (
                <ul className="header__nav-list">
                  <li className="header__nav-item user">
                    <Link
                      className="header__nav-link header__nav-link--profile"
                      to={AppRoute.Login}
                    >
                      <div className="header__avatar-wrapper user__avatar-wrapper"></div>
                      <span className="header__login">Sign in</span>
                    </Link>
                  </li>
                </ul>
              )}
            </nav>
          </div>
        </div>
      </header>

      <main className="page__main page__main--index">
        <h1 className="visually-hidden">Cities</h1>
        <CitiesList
          cities={CITIES}
          activeCity={activeCity}
          onCityChange={handleCityChange}
        />
        <div className="cities">
          <div className="cities__places-container container">
            <section className="cities__places places">
              <h2 className="visually-hidden">Places</h2>
              <b className="places__found">
                {cityOffers.length} places to stay in {activeCity}
              </b>
              <SortOptions
                activeSort={activeSort}
                onSortChange={setActiveSort}
              />
              {isOffersLoading && <Spinner />}
              {hasError && !isOffersLoading && (
                <p>Не удалось загрузить предложения. Попробуйте обновить страницу позже.</p>
              )}
              {!isOffersLoading && !hasError && (
                <OfferList
                  offers={sortedOffers}
                  onOfferHover={setSelectedPoint}
                />
              )}
            </section>
            <div className="cities__right-section">
              <Map city={city} points={points} selectedPoint={selectedPoint} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Home;
