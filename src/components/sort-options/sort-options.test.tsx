import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SortType } from '../../const';
import SortOptions from './sort-options';

describe('Component: SortOptions', () => {
  it('should open the list and choose an option', async () => {
    const handleSortChange = vi.fn();
    render(<SortOptions activeSort={SortType.Popular} onSortChange={handleSortChange} />);
    const list = screen.getByRole('list');

    await userEvent.click(screen.getByText('Sort by').nextElementSibling as Element);
    expect(list).toHaveClass('places__options--opened');

    await userEvent.click(screen.getByText(SortType.TopRated));

    expect(handleSortChange).toBeCalledWith(SortType.TopRated);
    expect(list).not.toHaveClass('places__options--opened');
  });
});
