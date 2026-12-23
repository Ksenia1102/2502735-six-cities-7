import { NameSpace } from '../../const';
import { makeFullOffer, makeReview, makeState } from '../../utils/mocks';
import { changeFavoriteStatusAction, fetchOfferDetailsAction, postReviewAction } from '../api-actions';
import offerReducer from './offer-reducer';

describe('Reducer: offer', () => {
  const state = makeState()[NameSpace.Offer];

  it('should clear the old offer while loading', () => {
    const result = offerReducer(state, { type: fetchOfferDetailsAction.pending.type });

    expect(result.activeOffer).toBeNull();
    expect(result.isOfferLoading).toBe(true);
  });

  it('should save the offer details', () => {
    const payload = { offer: makeFullOffer('5'), nearbyOffers: [], reviews: [] };

    const result = offerReducer(state, { type: fetchOfferDetailsAction.fulfilled.type, payload });

    expect(result.activeOffer).toEqual(payload.offer);
  });

  it('should set "not found" for status 404', () => {
    const result = offerReducer(state, { type: fetchOfferDetailsAction.rejected.type, payload: 404 });

    expect(result.isOfferNotFound).toBe(true);
  });

  it('should set the error for other statuses', () => {
    const result = offerReducer(state, { type: fetchOfferDetailsAction.rejected.type, payload: 500 });

    expect(result.hasOfferError).toBe(true);
  });

  it('should add a new review', () => {
    const result = offerReducer(state, { type: postReviewAction.fulfilled.type, payload: makeReview('2') });

    expect(result.reviews).toHaveLength(2);
  });

  it('should change the favorite status', () => {
    const result = offerReducer(state, {
      type: changeFavoriteStatusAction.fulfilled.type,
      payload: { offerId: '1', isFavorite: true },
    });

    expect(result.activeOffer?.isFavorite).toBe(true);
  });
});
