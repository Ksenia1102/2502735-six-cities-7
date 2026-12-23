import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { NameSpace } from '../../const';
import { changeCity } from '../../store/action';
import { wrapWithProviders } from '../../utils/mock-component';
import { makeState } from '../../utils/mocks';
import Home from './home';

describe('Page: Home', () => {
  it('should render the offers and change the city', async () => {
    const { wrappedComponent, store } = wrapWithProviders(<Home />, makeState());
    render(wrappedComponent);

    await userEvent.click(screen.getByText('Cologne'));

    expect(screen.getByText('Offer 1')).toBeInTheDocument();
    expect(store.getActions()).toContainEqual(changeCity('Cologne'));
  });

  it('should render the empty state', () => {
    const state = makeState();
    state[NameSpace.Offers].offers = [];

    render(wrapWithProviders(<Home />, state).wrappedComponent);

    expect(screen.getByText('No places to stay available')).toBeInTheDocument();
  });

  it('should render the spinner while loading', () => {
    const state = makeState();
    state[NameSpace.Offers].isOffersLoading = true;

    render(wrapWithProviders(<Home />, state).wrappedComponent);

    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('should render the server error', () => {
    const state = makeState();
    state[NameSpace.Offers].hasError = true;

    render(wrapWithProviders(<Home />, state).wrappedComponent);

    expect(screen.getByText(/Не удалось загрузить предложения/)).toBeInTheDocument();
  });
});
