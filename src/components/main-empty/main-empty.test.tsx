import { render, screen } from '@testing-library/react';
import MainEmpty from './main-empty';

describe('Component: MainEmpty', () => {
  it('should render the city name', () => {
    render(<MainEmpty city="Cologne" />);

    expect(screen.getByText('No places to stay available')).toBeInTheDocument();
    expect(screen.getByText(/Cologne/)).toBeInTheDocument();
  });
});
