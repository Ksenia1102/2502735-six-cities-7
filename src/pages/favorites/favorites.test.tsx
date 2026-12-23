import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { NameSpace } from '../../const';
import { changeCity } from '../../store/action';
import { fetchFavoritesAction } from '../../store/api-actions';
import { wrapWithProviders } from '../../utils/mock-component';
import { makeState } from '../../utils/mocks';
import Favorites from './favorites';

describe('Page: Favorites', () => {
  it('should load and render the favorites', async () => {
    const { wrappedComponent, store } = wrapWithProviders(<Favorites />, makeState());
    render(wrappedComponent);

    expect(store.getActions()[0].type).toBe(fetchFavoritesAction.pending.type);
    expect(screen.getByText('Offer 1')).toBeInTheDocument();

    await userEvent.click(screen.getByText('Paris'));

    expect(store.getActions()).toContainEqual(changeCity('Paris'));
  });

  it('should render the empty state', () => {
    const state = makeState();
    state[NameSpace.Favorites].favorites = [];

    render(wrapWithProviders(<Favorites />, state).wrappedComponent);

    expect(screen.getByText('Nothing yet saved.')).toBeInTheDocument();
  });

  it('should render the server error', () => {
    const state = makeState();
    state[NameSpace.Favorites].hasFavoritesError = true;

    render(wrapWithProviders(<Favorites />, state).wrappedComponent);

    expect(screen.getByText(/Не удалось загрузить избранное/)).toBeInTheDocument();
  });
});
