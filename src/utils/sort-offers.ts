import { Offer } from '../types/offer';
import { SortType } from '../components/sort-options/sort-options';

function sortOffers(offers: Offer[], sortType: SortType): Offer[] {
  switch (sortType) {
    case 'Price: low to high':
      return [...offers].sort((a, b) => a.price - b.price);
    case 'Price: high to low':
      return [...offers].sort((a, b) => b.price - a.price);
    case 'Top rated first':
      return [...offers].sort((a, b) => b.rating - a.rating);
    case 'Popular':
    default:
      return offers;
  }
}

export default sortOffers;
