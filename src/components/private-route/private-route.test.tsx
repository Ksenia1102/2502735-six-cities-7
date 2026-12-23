import { render, screen } from '@testing-library/react';
import { Route, Routes } from 'react-router-dom';
import { AppRoute, AuthorizationStatus } from '../../const';
import { wrapWithProviders } from '../../utils/mock-component';
import { makeState } from '../../utils/mocks';
import PrivateRoute from './private-route';

describe('Component: PrivateRoute', () => {
  const renderRoute = (status: AuthorizationStatus) => {
    const { wrappedComponent } = wrapWithProviders(
      <Routes>
        <Route path={AppRoute.Login} element={<p>Login page</p>} />
        <Route path={AppRoute.Favorites} element={<PrivateRoute><p>Private page</p></PrivateRoute>} />
      </Routes>,
      makeState(status),
      AppRoute.Favorites
    );

    render(wrappedComponent);
  };

  it('should render the spinner while the status is unknown', () => {
    renderRoute(AuthorizationStatus.Unknown);

    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('should redirect the guest', () => {
    renderRoute(AuthorizationStatus.NoAuth);

    expect(screen.getByText('Login page')).toBeInTheDocument();
  });

  it('should render the page for the authorized user', () => {
    renderRoute(AuthorizationStatus.Auth);

    expect(screen.getByText('Private page')).toBeInTheDocument();
  });
});
