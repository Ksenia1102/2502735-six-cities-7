import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { CITIES } from '../../const';
import CitiesList from './cities-list';

describe('Component: CitiesList', () => {
  it('should render the cities and handle a click', async () => {
    const handleCityChange = vi.fn();
    render(
      <MemoryRouter>
        <CitiesList cities={CITIES} activeCity="Paris" onCityChange={handleCityChange} />
      </MemoryRouter>
    );

    await userEvent.click(screen.getByText('Cologne'));

    expect(screen.getAllByRole('link')).toHaveLength(CITIES.length);
    expect(handleCityChange).toBeCalledWith('Cologne');
  });
});
