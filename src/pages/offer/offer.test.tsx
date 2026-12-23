import { render, screen } from '@testing-library/react';
import { Route, Routes } from 'react-router-dom';
import { AppRoute, AuthorizationStatus, NameSpace } from '../../const';
import { fetchOfferDetailsAction } from '../../store/api-actions';
import { RootState } from '../../store';
import { wrapWithProviders } from '../../utils/mock-component';
import { makeState } from '../../utils/mocks';
import Offer from './offer';

describe('Page: Offer', () => {
  const renderPage = (state: RootState) => {
    const { wrappedComponent, store } = wrapWithProviders(
      <Routes>
        <Route path={AppRoute.Offer} element={<Offer />} />
      </Routes>,
      state,
      '/offer/1'
    );

    render(wrappedComponent);

    return store;
  };

  it('should load and render the offer', () => {
    const store = renderPage(makeState(AuthorizationStatus.Auth));

    expect(store.getActions()[0].type).toBe(fetchOfferDetailsAction.pending.type);
    expect(screen.getByText('1 Bedroom')).toBeInTheDocument();
    expect(screen.getByText('Max 1 adult')).toBeInTheDocument();
    expect(screen.getByText('Your review')).toBeInTheDocument();
  });

  it('should hide the form from the guest', () => {
    renderPage(makeState());

    expect(screen.queryByText('Your review')).not.toBeInTheDocument();
  });

  it('should render the 404 page', () => {
    const state = makeState();
    state[NameSpace.Offer].isOfferNotFound = true;

    renderPage(state);

    expect(screen.getByText('404')).toBeInTheDocument();
  });

  it('should render the server error', () => {
    const state = makeState();
    state[NameSpace.Offer].hasOfferError = true;

    renderPage(state);

    expect(screen.getByText(/Не удалось загрузить предложение/)).toBeInTheDocument();
  });

  it('should render the spinner while loading', () => {
    const state = makeState();
    state[NameSpace.Offer].isOfferLoading = true;

    renderPage(state);

    expect(screen.getByRole('status')).toBeInTheDocument();
  });
});
