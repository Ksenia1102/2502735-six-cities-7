import { NameSpace, SortType } from '../const';
import { makeOffer, makeReview, makeState } from '../utils/mocks';
import { makeSelectSortedCityOffers, selectCityOffers, selectLatestReviews } from './selectors';

describe('Selectors', () => {
  const state = makeState();
  const otherOffer = { ...makeOffer('2'), city: { ...makeOffer().city, name: 'Cologne' } };
  state[NameSpace.Offers].offers = [makeOffer('1'), otherOffer];

  it('should return the offers of the active city', () => {
    expect(selectCityOffers(state)).toEqual([makeOffer('1')]);
  });

  it('should return the sorted offers', () => {
    const selectSortedOffers = makeSelectSortedCityOffers();

    expect(selectSortedOffers(state, SortType.TopRated)).toEqual([makeOffer('1')]);
  });

  it('should return 10 newest reviews', () => {
    state[NameSpace.Offer].reviews = Array.from({ length: 12 }, (_item, i) =>
      makeReview(String(i), `${2000 + i}-01-01T00:00:00.000Z`));

    const result = selectLatestReviews(state);

    expect(result).toHaveLength(10);
    expect(result[0].id).toBe('11');
  });
});
