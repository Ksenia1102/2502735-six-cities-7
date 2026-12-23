import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { postReviewAction } from '../../store/api-actions';
import { wrapWithProviders } from '../../utils/mock-component';
import { makeReview, makeState } from '../../utils/mocks';
import ReviewForm from './comment-form';

describe('Component: ReviewForm', () => {
  const fillForm = async () => {
    await userEvent.click(screen.getByTitle('perfect'));
    await userEvent.type(screen.getByRole('textbox'), 'a'.repeat(50));
    await userEvent.click(screen.getByRole('button', { name: 'Submit' }));
  };

  it('should disable the button for an empty form', () => {
    const { wrappedComponent } = wrapWithProviders(<ReviewForm offerId="1" />, makeState());

    render(wrappedComponent);

    expect(screen.getByRole('button', { name: 'Submit' })).toBeDisabled();
  });

  it('should send the review and clear the form', async () => {
    const { wrappedComponent, store, mockAPI } = wrapWithProviders(<ReviewForm offerId="1" />, makeState());
    mockAPI.onPost('/comments/1').reply(201, makeReview());
    render(wrappedComponent);

    await fillForm();

    expect(screen.getByRole('textbox')).toHaveValue('');
    expect(store.getActions()[0].type).toBe(postReviewAction.pending.type);
  });

  it('should show the error and keep the text', async () => {
    const { wrappedComponent, mockAPI } = wrapWithProviders(<ReviewForm offerId="1" />, makeState());
    mockAPI.onPost('/comments/1').reply(400);
    render(wrappedComponent);

    await fillForm();

    expect(screen.getByText(/Не удалось отправить/)).toBeInTheDocument();
    expect(screen.getByRole('textbox')).toHaveValue('a'.repeat(50));
  });
});
