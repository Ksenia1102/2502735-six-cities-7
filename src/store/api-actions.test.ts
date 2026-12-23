import { APIRoute } from '../const';
import { createMockStore } from '../utils/mock-component';
import { makeFullOffer, makeOffer, makeReview, makeState } from '../utils/mocks';
import { requireAuthorization, setUserEmail } from './action';
import {
  changeFavoriteStatusAction,
  checkAuthAction,
  fetchFavoritesAction,
  fetchOfferDetailsAction,
  fetchOffersAction,
  loginAction,
  logoutAction,
  postReviewAction,
} from './api-actions';

describe('Async actions', () => {
  const setup = () => {
    const { store, mockAPI } = createMockStore(makeState());
    const getTypes = () => store.getActions().map((action) => action.type);

    return { store, mockAPI, getTypes };
  };

  it('fetchOffersAction: should return the offers', async () => {
    const { store, mockAPI } = setup();
    mockAPI.onGet(APIRoute.Offers).reply(200, [makeOffer()]);

    const result = await store.dispatch(fetchOffersAction());

    expect(result.payload).toEqual([makeOffer()]);
  });

  it('fetchOfferDetailsAction: should return the offer, nearby offers and reviews', async () => {
    const { store, mockAPI } = setup();
    mockAPI.onGet('/offers/1').reply(200, makeFullOffer());
    mockAPI.onGet('/offers/1/nearby').reply(200, []);
    mockAPI.onGet('/comments/1').reply(200, [makeReview()]);

    const result = await store.dispatch(fetchOfferDetailsAction('1'));

    expect(result.payload).toEqual({ offer: makeFullOffer(), nearbyOffers: [], reviews: [makeReview()] });
  });

  it('fetchOfferDetailsAction: should return the status on error', async () => {
    const { store, mockAPI } = setup();
    mockAPI.onGet('/offers/1').reply(404);

    const result = await store.dispatch(fetchOfferDetailsAction('1'));

    expect(result.payload).toBe(404);
  });

  it('postReviewAction: should return the new review', async () => {
    const { store, mockAPI } = setup();
    mockAPI.onPost('/comments/1').reply(201, makeReview());

    const result = await store.dispatch(postReviewAction({ offerId: '1', comment: 'text', rating: 5 }));

    expect(result.payload).toEqual(makeReview());
  });

  it('checkAuthAction: should authorize the user', async () => {
    const { store, mockAPI } = setup();
    mockAPI.onGet(APIRoute.Login).reply(200, { email: 'test@test.ru' });

    await store.dispatch(checkAuthAction());

    expect(store.getActions()).toContainEqual(setUserEmail('test@test.ru'));
  });

  it('checkAuthAction: should not authorize the guest', async () => {
    const { store, mockAPI, getTypes } = setup();
    mockAPI.onGet(APIRoute.Login).reply(401);

    await store.dispatch(checkAuthAction());

    expect(getTypes()).toContain(requireAuthorization.type);
    expect(getTypes()).not.toContain(fetchFavoritesAction.pending.type);
  });

  it('loginAction: should authorize the user and reload the data', async () => {
    const { store, mockAPI, getTypes } = setup();
    mockAPI.onPost(APIRoute.Login).reply(201, { email: 'test@test.ru', token: 'secret' });

    await store.dispatch(loginAction({ email: 'test@test.ru', password: 'a1' }));

    expect(getTypes()).toContain(requireAuthorization.type);
    expect(getTypes()).toContain(fetchOffersAction.pending.type);
    expect(getTypes()).toContain(fetchFavoritesAction.pending.type);
  });

  it('logoutAction: should end the session', async () => {
    const { store, mockAPI, getTypes } = setup();
    mockAPI.onDelete(APIRoute.Logout).reply(204);

    await store.dispatch(logoutAction());

    expect(getTypes()).toContain(requireAuthorization.type);
  });

  it('fetchFavoritesAction: should return the favorites', async () => {
    const { store, mockAPI } = setup();
    mockAPI.onGet(APIRoute.Favorite).reply(200, [makeOffer('1', true)]);

    const result = await store.dispatch(fetchFavoritesAction());

    expect(result.payload).toEqual([makeOffer('1', true)]);
  });

  it.each([
    [true, '/favorite/1/1'],
    [false, '/favorite/1/0'],
  ])('changeFavoriteStatusAction: should send the status (%s)', async (isFavorite, url) => {
    const { store, mockAPI } = setup();
    mockAPI.onPost(url).reply(201);

    const result = await store.dispatch(changeFavoriteStatusAction({ offerId: '1', isFavorite }));

    expect(result.payload).toEqual({ offerId: '1', isFavorite });
  });
});
