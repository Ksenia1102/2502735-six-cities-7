import { makeOffer, makeState } from '../../utils/mocks';
import { NameSpace } from '../../const';
import { changeCity } from '../action';
import { changeFavoriteStatusAction, fetchOffersAction } from '../api-actions';
import offersReducer from './offers-reducer';

describe('Reducer: offers', () => {
  const state = makeState()[NameSpace.Offers];

  it('should return the initial state', () => {
    const result = offersReducer(undefined, { type: 'unknown' });

    expect(result).toEqual({ city: 'Paris', offers: [], isOffersLoading: false, hasError: false });
  });

  it('should change the city', () => {
    expect(offersReducer(state, changeCity('Cologne')).city).toBe('Cologne');
  });

  it('should set the loading flag', () => {
    const result = offersReducer(state, { type: fetchOffersAction.pending.type });

    expect(result.isOffersLoading).toBe(true);
  });

  it('should save the offers', () => {
    const offers = [makeOffer('7')];

    const result = offersReducer(state, { type: fetchOffersAction.fulfilled.type, payload: offers });

    expect(result.offers).toEqual(offers);
    expect(result.isOffersLoading).toBe(false);
  });

  it('should set the error flag', () => {
    const result = offersReducer(state, { type: fetchOffersAction.rejected.type });

    expect(result.hasError).toBe(true);
  });

  it('should change the favorite status', () => {
    const result = offersReducer(state, {
      type: changeFavoriteStatusAction.fulfilled.type,
      payload: { offerId: '1', isFavorite: true },
    });

    expect(result.offers[0].isFavorite).toBe(true);
  });
});
