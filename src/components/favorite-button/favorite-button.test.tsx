import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Route, Routes } from 'react-router-dom';
import { AppRoute, AuthorizationStatus } from '../../const';
import { changeFavoriteStatusAction } from '../../store/api-actions';
import { wrapWithProviders } from '../../utils/mock-component';
import { makeState } from '../../utils/mocks';
import FavoriteButton from './favorite-button';

describe('Component: FavoriteButton', () => {
  const button = <FavoriteButton offerId="1" isFavorite={false} block="place-card" width={18} height={19} />;
  const routes = (
    <Routes>
      <Route path={AppRoute.Home} element={button} />
      <Route path={AppRoute.Login} element={<p>Login page</p>} />
    </Routes>
  );

  it('should redirect the guest to login', async () => {
    const { wrappedComponent } = wrapWithProviders(routes, makeState());
    render(wrappedComponent);

    await userEvent.click(screen.getByRole('button'));

    expect(screen.getByText('Login page')).toBeInTheDocument();
  });

  it('should change the status for the authorized user', async () => {
    const { wrappedComponent, store } = wrapWithProviders(routes, makeState(AuthorizationStatus.Auth));
    render(wrappedComponent);

    await userEvent.click(screen.getByRole('button'));

    expect(store.getActions()[0].type).toBe(changeFavoriteStatusAction.pending.type);
  });
});
