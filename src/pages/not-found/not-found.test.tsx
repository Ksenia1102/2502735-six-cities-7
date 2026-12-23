import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import NotFound from './not-found';

describe('Page: NotFound', () => {
  it('should render the link to the main page', () => {
    render(
      <MemoryRouter>
        <NotFound />
      </MemoryRouter>
    );

    expect(screen.getByRole('link')).toHaveAttribute('href', '/');
  });
});
