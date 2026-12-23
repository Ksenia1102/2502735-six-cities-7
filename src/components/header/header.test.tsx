import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AuthorizationStatus } from '../../const';
import { logoutAction } from '../../store/api-actions';
import { wrapWithProviders } from '../../utils/mock-component';
import { makeState } from '../../utils/mocks';
import Header from './header';

describe('Component: Header', () => {
  it('should render "Sign in" for the guest', () => {
    const { wrappedComponent } = wrapWithProviders(<Header />, makeState());

    render(wrappedComponent);

    expect(screen.getByText('Sign in')).toBeInTheDocument();
  });

  it('should render the user and log out on click', async () => {
    const { wrappedComponent, store } = wrapWithProviders(<Header />, makeState(AuthorizationStatus.Auth));
    render(wrappedComponent);

    expect(screen.getByText('test@test.ru')).toBeInTheDocument();
    await userEvent.click(screen.getByText('Log Out'));

    expect(store.getActions()[0].type).toBe(logoutAction.pending.type);
  });
});
