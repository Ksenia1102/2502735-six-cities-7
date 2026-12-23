import { AuthorizationStatus, NameSpace } from '../../const';
import { makeOffer, makeState } from '../../utils/mocks';
import { requireAuthorization } from '../action';
import { fetchFavoritesAction } from '../api-actions';
import favoritesReducer from './favorites-reducer';

describe('Reducer: favorites', () => {
  const state = makeState()[NameSpace.Favorites];

  it('should set the loading flag', () => {
    const result = favoritesReducer(state, { type: fetchFavoritesAction.pending.type });

    expect(result.isFavoritesLoading).toBe(true);
  });

  it('should save the favorites', () => {
    const payload = [makeOffer('9', true)];

    const result = favoritesReducer(state, { type: fetchFavoritesAction.fulfilled.type, payload });

    expect(result.favorites).toEqual(payload);
  });

  it('should set the error flag', () => {
    const result = favoritesReducer(state, { type: fetchFavoritesAction.rejected.type });

    expect(result.hasFavoritesError).toBe(true);
  });

  it('should clear the favorites after logout', () => {
    const result = favoritesReducer(state, requireAuthorization(AuthorizationStatus.NoAuth));

    expect(result.favorites).toEqual([]);
  });
});
