import { SortType } from '../const';
import { makeOffer } from './mocks';
import sortOffers from './sort-offers';

describe('Function: sortOffers', () => {
  const offers = [
    { ...makeOffer('1'), price: 200, rating: 3 },
    { ...makeOffer('2'), price: 100, rating: 5 },
  ];

  const getIds = (sortType: SortType) => sortOffers(offers, sortType).map((offer) => offer.id);

  it('should keep the order for "Popular"', () => {
    expect(getIds(SortType.Popular)).toEqual(['1', '2']);
  });

  it('should sort by price from low to high', () => {
    expect(getIds(SortType.PriceLowToHigh)).toEqual(['2', '1']);
  });

  it('should sort by price from high to low', () => {
    expect(getIds(SortType.PriceHighToLow)).toEqual(['1', '2']);
  });

  it('should sort by rating', () => {
    expect(getIds(SortType.TopRated)).toEqual(['2', '1']);
  });
});
