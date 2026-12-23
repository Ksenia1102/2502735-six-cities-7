import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { wrapWithProviders } from '../../utils/mock-component';
import { makeOffer, makeState } from '../../utils/mocks';
import Card from './cards';

describe('Component: Card', () => {
  it('should render the offer', () => {
    const { wrappedComponent } = wrapWithProviders(<Card offer={makeOffer()} />, makeState());

    render(wrappedComponent);

    expect(screen.getByText('Offer 1')).toBeInTheDocument();
    expect(screen.getByText('Premium')).toBeInTheDocument();
    expect(screen.getByText('Room')).toBeInTheDocument();
  });

  it('should call the handlers on hover', async () => {
    const handleMouseEnter = vi.fn();
    const handleMouseLeave = vi.fn();
    const { wrappedComponent } = wrapWithProviders(
      <Card offer={makeOffer()} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave} />,
      makeState()
    );
    render(wrappedComponent);

    await userEvent.hover(screen.getByRole('article'));
    await userEvent.unhover(screen.getByRole('article'));

    expect(handleMouseEnter).toBeCalledWith('1');
    expect(handleMouseLeave).toBeCalledTimes(1);
  });
});
