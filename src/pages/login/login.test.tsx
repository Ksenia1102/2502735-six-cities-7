import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { loginAction } from '../../store/api-actions';
import { changeCity } from '../../store/action';
import { wrapWithProviders } from '../../utils/mock-component';
import { makeState } from '../../utils/mocks';
import Login from './login';

describe('Page: Login', () => {
  const fillForm = async (password: string) => {
    await userEvent.type(screen.getByPlaceholderText('Email'), 'test@test.ru');
    await userEvent.type(screen.getByPlaceholderText('Password'), password);
    await userEvent.click(screen.getByRole('button', { name: 'Sign in' }));
  };

  it('should not send a password without a digit', async () => {
    const { wrappedComponent, store } = wrapWithProviders(<Login />, makeState());
    render(wrappedComponent);

    await fillForm('abc');

    expect(screen.getByText(/минимум одну букву/)).toBeInTheDocument();
    expect(store.getActions()).toHaveLength(0);
  });

  it('should send a valid form', async () => {
    const { wrappedComponent, store, mockAPI } = wrapWithProviders(<Login />, makeState());
    mockAPI.onPost('/login').reply(400);
    render(wrappedComponent);

    await fillForm('a1');

    expect(store.getActions()[0].type).toBe(loginAction.pending.type);
    expect(screen.getByText(/Не удалось войти/)).toBeInTheDocument();
  });

  it('should change the city on the city link click', async () => {
    const { wrappedComponent, store } = wrapWithProviders(<Login />, makeState());
    const { container } = render(wrappedComponent);

    await userEvent.click(container.querySelector('.locations__item-link') as Element);

    expect(store.getActions()[0].type).toBe(changeCity.type);
  });
});
